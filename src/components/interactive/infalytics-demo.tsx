"use client";

import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { RotateCcwIcon } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion";

type Point = { label: string; value: number };
type Sample = {
  id: string;
  question: string;
  finding: string;
  kind: "bar" | "line";
  unit: string;
  title: string;
  data: Point[];
};

// Fictional station and fictional shows. All numbers are made up.
const SAMPLES: Sample[] = [
  {
    id: "shows",
    question: "Which shows grew this month?",
    finding: "Delta Jazz Hour grew the most this month. Market Talk is the only show that shrank.",
    kind: "bar",
    unit: "%",
    title: "Listener change this month",
    data: [
      { label: "Delta Jazz Hour", value: 14 },
      { label: "Morning Porch", value: 9 },
      { label: "Story Hour", value: 5 },
      { label: "Night Garden", value: 2 },
      { label: "Market Talk", value: -3 },
    ],
  },
  {
    id: "donors",
    question: "When do members donate most?",
    finding: "Most gifts come in the morning, with a second smaller peak after dinner.",
    kind: "line",
    unit: "",
    title: "Gifts by time of day",
    data: [
      { label: "6a", value: 12 },
      { label: "8a", value: 34 },
      { label: "10a", value: 22 },
      { label: "Noon", value: 16 },
      { label: "3p", value: 11 },
      { label: "6p", value: 19 },
      { label: "8p", value: 26 },
      { label: "10p", value: 9 },
    ],
  },
  {
    id: "listeners",
    question: "Where are our new listeners?",
    finding: "Most new listeners are in Cedar Falls. Harbor Point is second.",
    kind: "bar",
    unit: "",
    title: "New listeners by town",
    data: [
      { label: "Cedar Falls", value: 420 },
      { label: "Harbor Point", value: 310 },
      { label: "Lakeview", value: 240 },
      { label: "Pine Ridge", value: 150 },
      { label: "Oak Hollow", value: 90 },
    ],
  },
];

type Msg =
  | { id: number; role: "user"; text: string }
  | { id: number; role: "bot"; sample: Sample };

const W = 264;

function BarChart({ s, animate }: { s: Sample; animate: boolean }) {
  const rowH = 30;
  const labelW = 100;
  const valW = 40;
  const barMax = W - labelW - valW;
  const max = Math.max(...s.data.map((d) => Math.abs(d.value)));
  const hasNeg = s.data.some((d) => d.value < 0);
  const zero = hasNeg ? barMax * 0.15 : 0;
  const scale = (barMax - zero) / max;
  return (
    <svg viewBox={`0 0 ${W} ${rowH * s.data.length}`} className="block w-full" aria-hidden>
      {s.data.map((d, i) => {
        const w = Math.abs(d.value) * scale;
        const x = d.value < 0 ? labelW + zero - w : labelW + zero;
        const neg = d.value < 0;
        return (
          <g key={d.label} transform={`translate(0 ${i * rowH})`}>
            <text x={0} y={rowH / 2 + 4} fontSize={13} className="fill-foreground">
              {d.label}
            </text>
            <motion.rect
              x={x}
              y={5}
              height={rowH - 10}
              rx={4}
              className={neg ? "fill-muted-foreground/60" : "fill-brand"}
              initial={animate ? { width: 0 } : false}
              animate={{ width: w }}
              transition={{ duration: 0.7, delay: 0.1 + i * 0.08, ease: "easeOut" }}
            />
            <motion.text
              x={labelW + zero + (neg ? 6 : w + 6)}
              y={rowH / 2 + 4}
              fontSize={13}
              className="fill-muted-foreground font-mono"
              initial={animate ? { opacity: 0 } : false}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 + i * 0.08 }}
            >
              {(d.value > 0 && s.unit ? "+" : "") + d.value + s.unit}
            </motion.text>
          </g>
        );
      })}
    </svg>
  );
}

function LineChart({ s, animate }: { s: Sample; animate: boolean }) {
  const H = 140;
  const padX = 12;
  const top = 26;
  const bottom = 22;
  const max = Math.max(...s.data.map((d) => d.value));
  const pts = s.data.map((d, i) => ({
    x: padX + (i * (W - padX * 2)) / (s.data.length - 1),
    y: top + (1 - d.value / max) * (H - top - bottom),
    ...d,
  }));
  const path = pts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const peak = pts.reduce((a, b) => (b.value > a.value ? b : a));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" aria-hidden>
      <line x1={padX} x2={W - padX} y1={H - bottom} y2={H - bottom} className="stroke-border" />
      <motion.path
        d={path}
        fill="none"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-brand"
        initial={animate ? { pathLength: 0 } : false}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.1, ease: "easeInOut" }}
      />
      {pts.map((p, i) => (
        <g key={p.label}>
          <motion.circle
            cx={p.x}
            cy={p.y}
            r={p === peak ? 5 : 3}
            className={p === peak ? "fill-brand" : "fill-card stroke-brand"}
            strokeWidth={2}
            initial={animate ? { opacity: 0 } : false}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 + (i / pts.length) * 0.9 }}
          />
          <text
            x={p.x}
            y={H - 6}
            fontSize={11.5}
            textAnchor="middle"
            className="fill-muted-foreground"
          >
            {p.label}
          </text>
        </g>
      ))}
      <motion.text
        x={Math.min(Math.max(peak.x, 30), W - 30)}
        y={peak.y - 10}
        fontSize={12}
        textAnchor="middle"
        className="fill-foreground font-mono"
        initial={animate ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        {peak.value} gifts
      </motion.text>
    </svg>
  );
}

function srSummary(s: Sample) {
  return `${s.title}: ${s.data.map((d) => `${d.label} ${d.value}${s.unit}`).join(", ")}.`;
}

function Typing() {
  return (
    <div
      className="flex w-fit items-center gap-1.5 rounded-2xl rounded-bl-md bg-muted px-4 py-3"
      aria-hidden
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="size-2 animate-bounce rounded-full bg-muted-foreground/60 motion-reduce:animate-none"
          style={{ animationDelay: `${i * 140}ms` }}
        />
      ))}
    </div>
  );
}

export function InfalyticsDemo() {
  const reduce = useReducedMotionSafe();
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [busy, setBusy] = useState(false);
  const [asked, setAsked] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const log = useRef<HTMLDivElement>(null);
  const idRef = useRef(0);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  useEffect(() => {
    const el = log.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [msgs, busy, reduce]);

  const ask = useCallback(
    (s: Sample) => {
      if (busy) return;
      setAsked(s.id);
      setMsgs((m) => [...m, { id: ++idRef.current, role: "user", text: s.question }]);
      setBusy(true);
      timer.current = setTimeout(
        () => {
          setMsgs((m) => [...m, { id: ++idRef.current, role: "bot", sample: s }]);
          setBusy(false);
        },
        reduce ? 0 : 1100,
      );
    },
    [busy, reduce],
  );

  const reset = () => {
    if (timer.current) clearTimeout(timer.current);
    setMsgs([]);
    setBusy(false);
    setAsked(null);
  };

  return (
    <section
      aria-label="Try it: sample questions with demo data"
      className="flex h-full flex-col overflow-hidden rounded-xl border bg-muted/30"
    >
      <div className="flex min-h-11 items-center justify-between gap-2 border-b bg-card px-3">
        <p className="text-sm font-semibold">Try a question</p>
        <button
          type="button"
          onClick={reset}
          disabled={msgs.length === 0 && !busy}
          className="-mr-1 inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-brand disabled:cursor-default disabled:opacity-40 disabled:hover:bg-transparent"
        >
          <RotateCcwIcon className="size-4" aria-hidden />
          Reset
        </button>
      </div>

      <div
        ref={log}
        role="log"
        aria-live="polite"
        aria-relevant="additions"
        aria-label="Conversation"
        className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overscroll-contain p-3"
      >
        {msgs.length === 0 && !busy ? (
          <p className="my-auto text-center text-sm text-muted-foreground">
            Pick a question to see how an answer looks.
          </p>
        ) : null}
        {msgs.map((m) =>
          m.role === "user" ? (
            <motion.p
              key={m.id}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-brand px-3.5 py-2 text-sm text-brand-foreground"
            >
              <span className="sr-only">You asked: </span>
              {m.text}
            </motion.p>
          ) : (
            <motion.div
              key={m.id}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-[380px] rounded-2xl rounded-bl-md border bg-card px-3 py-3"
            >
              <p className="text-sm leading-snug">
                <span className="sr-only">Answer: </span>
                {m.sample.finding}
              </p>
              <figure className="mt-3 max-w-[340px]">
                <figcaption className="mb-1.5 text-xs font-medium text-muted-foreground">
                  {m.sample.title}
                </figcaption>
                <div role="img" aria-label={srSummary(m.sample)}>
                  {m.sample.kind === "bar" ? (
                    <BarChart s={m.sample} animate={!reduce} />
                  ) : (
                    <LineChart s={m.sample} animate={!reduce} />
                  )}
                </div>
              </figure>
            </motion.div>
          ),
        )}
        {busy ? (
          <div>
            <span className="sr-only" role="status">
              Working on the answer
            </span>
            <Typing />
          </div>
        ) : null}
      </div>

      <div className="border-t bg-card p-3">
        <ul className="flex flex-wrap gap-2" aria-label="Sample questions">
          {SAMPLES.map((s) => (
            <li key={s.id}>
              <button
                type="button"
                disabled={busy}
                aria-pressed={asked === s.id}
                onClick={() => ask(s)}
                className={cn(
                  "min-h-11 cursor-pointer rounded-full border px-3.5 text-left text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand disabled:cursor-default disabled:opacity-60",
                  asked === s.id
                    ? "border-brand bg-brand/10 text-brand"
                    : "bg-background hover:bg-muted",
                )}
              >
                {s.question}
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-muted-foreground">
          Illustration with demo data. Not a real station.
        </p>
      </div>
    </section>
  );
}
