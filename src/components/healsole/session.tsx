"use client";

import { cn } from "@/lib/utils";
import { PlayIcon, RotateCcwIcon, SquareIcon } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion";
import { Card, Section, btn, chip, chipOff, chipOn } from "./shared";

const STATES = [
  {
    id: "collecting_baseline",
    short: "Baseline",
    time: "15 s",
    w: 18,
    text: "Stationary pre-exercise measurement. The motors are off.",
  },
  {
    id: "running",
    short: "Running",
    time: "3-5 min",
    w: 56,
    text: "Motors on, with continuous monitoring. The ankle is moved by the dual-motor mechanism.",
  },
  {
    id: "collecting_post",
    short: "Post",
    time: "15 s",
    w: 18,
    text: "Post-exercise measurement, again 15 seconds.",
  },
  {
    id: "completed",
    short: "Completed",
    time: "stores averages",
    w: 8,
    text: "The session is finalised and the computed averages are stored, so before and after can be compared.",
  },
] as const;

const PLAY_MS = 12000;
const N = 120;
const BOUNDS = [0.18, 0.74, 0.92, 1];

/** Toy curve, deliberately without units. It is not participant data. */
function trace(i: number) {
  const t = i / (N - 1);
  const ramp = t < 0.18 ? 0 : t > 0.74 ? 1 : (t - 0.18) / 0.56;
  const s = ramp * ramp * (3 - 2 * ramp);
  const wob = Math.sin(i * 1.7) * 0.02 + Math.sin(i * 0.63 + 1) * 0.03 + Math.sin(i * 3.1) * 0.012;
  return 0.36 + 0.22 * s + wob;
}

export function SessionFlow() {
  const reduce = useReducedMotionSafe();
  const [sel, setSel] = useState(0);
  const [p, setP] = useState(0); // 0..1 progress
  const [mode, setMode] = useState<"idle" | "play" | "done" | "stopped">("idle");
  const [stopAt, setStopAt] = useState<number | null>(null);
  const raf = useRef(0);
  const pRef = useRef(0);
  const stateIdx = BOUNDS.findIndex((b) => p <= b);
  const cur = mode === "idle" ? sel : Math.max(0, stateIdx);

  useEffect(() => {
    if (mode !== "play") return;
    let last = performance.now();
    const tick = (now: number) => {
      pRef.current = Math.min(1, pRef.current + (now - last) / PLAY_MS);
      last = now;
      setP(pRef.current);
      if (pRef.current >= 1) {
        setMode("done");
        return;
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [mode]);

  const start = () => {
    pRef.current = 0;
    setP(0);
    setStopAt(null);
    if (reduce) {
      setP(1);
      setMode("done");
    } else setMode("play");
  };
  const reset = () => {
    cancelAnimationFrame(raf.current);
    pRef.current = 0;
    setP(0);
    setStopAt(null);
    setMode("idle");
  };
  const stopEarly = () => {
    cancelAnimationFrame(raf.current);
    setStopAt(pRef.current);
    setMode("stopped");
  };

  const shown = mode === "idle" ? 0 : stopAt ?? p;
  const W = 340,
    H = 120,
    L = 8,
    R = 332,
    T = 10,
    B = 108;
  const pts = useMemo(() => Array.from({ length: N }, (_, i) => [L + (i / (N - 1)) * (R - L), B - trace(i) * (B - T) * 1.2 + 6] as const), []);
  const upto = pts.filter((_, i) => i / (N - 1) <= shown);
  const path = upto.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const x18 = L + 0.18 * (R - L);
  const x74 = L + 0.74 * (R - L);
  const x92 = L + 0.92 * (R - L);

  return (
    <Section
      id="session"
      kicker="A session"
      title="Four states, one exercise"
      intro="The backend walks every session through the same workflow. Tap a state, or press play to run a whole session in about 12 seconds."
    >
      <Card className="flex flex-col gap-4 p-3 sm:p-5">
        <div role="group" aria-label="Session states" className="grid grid-cols-2 gap-1.5 sm:flex">
          {STATES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={cur === i}
              onClick={() => {
                if (mode === "play") return;
                reset();
                setSel(i);
              }}
              style={{ flexGrow: [20, 38, 20, 22][i] }}
              className={cn(chip, "min-w-0 sm:basis-0", cur === i ? chipOn : chipOff)}
            >
              <span className="block font-mono text-[11px] text-muted-foreground sm:text-xs">{i + 1}</span>
              <span className="block truncate text-[13px] font-medium text-foreground sm:text-sm">{s.short}</span>
              <span className="block truncate text-[10px] text-muted-foreground sm:text-xs">{s.time}</span>
            </button>
          ))}
        </div>

        <div aria-live="polite" className="rounded-lg border bg-muted/40 p-4 text-sm">
          <p className="font-mono text-xs text-brand">{STATES[cur].id}</p>
          <p className="mt-1 leading-relaxed">{STATES[cur].text}</p>
          {mode === "stopped" ? (
            <p className="mt-2 rounded-md border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs">
              Participant stopped early. The system moves to the appropriate state and keeps the data collected so
              far.
            </p>
          ) : null}
        </div>

        <figure className="flex flex-col gap-2">
          <div className="relative">
            <svg
              viewBox={`0 0 ${W} ${H}`}
              role="img"
              aria-label="Simulated telemetry trace for one session. It has no units and is not participant data. It is flat during the baseline, rises gently while the motors run, and settles during the post period."
              className="w-full rounded-lg border bg-card"
            >
              <rect x={x18} y={0} width={x74 - x18} height={H} className="fill-brand/10" />
              <line x1={x18} x2={x18} y1={0} y2={H} className="stroke-border" strokeDasharray="3 3" />
              <line x1={x74} x2={x74} y1={0} y2={H} className="stroke-border" strokeDasharray="3 3" />
              <line x1={x92} x2={x92} y1={0} y2={H} className="stroke-border" strokeDasharray="3 3" />
              <text x={(L + x18) / 2} y={H - 4} textAnchor="middle" className="fill-muted-foreground text-[8px]">baseline</text>
              <text x={(x18 + x74) / 2} y={H - 4} textAnchor="middle" className="fill-muted-foreground text-[8px]">running (motors on)</text>
              <text x={(x74 + x92) / 2} y={H - 4} textAnchor="middle" className="fill-muted-foreground text-[8px]">post</text>
              <path d={pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ")} fill="none" strokeWidth="1.5" strokeDasharray="2 3" className="stroke-muted-foreground/40" />
              <path d={path} fill="none" strokeWidth="2" strokeLinejoin="round" className="stroke-brand" />
              {mode === "play" || mode === "stopped" ? (
                <line x1={L + shown * (R - L)} x2={L + shown * (R - L)} y1={0} y2={H - 14} className={mode === "stopped" ? "stroke-amber-500" : "stroke-foreground/40"} />
              ) : null}
              <text x={W - 6} y={14} textAnchor="end" className="fill-muted-foreground font-mono text-[9px] uppercase tracking-widest">simulated</text>
            </svg>
          </div>
          <figcaption className="text-xs text-muted-foreground">
            Simulated, illustrative trace. No units, not participant data. Segment widths are not to scale.
          </figcaption>
        </figure>

        <div className="flex flex-wrap gap-2">
          <button type="button" className={btn} onClick={start} disabled={mode === "play"}>
            <PlayIcon className="size-4" aria-hidden />
            {mode === "done" || mode === "stopped" ? "Play again" : "Play session"}
          </button>
          <button type="button" className={btn} onClick={stopEarly} disabled={mode !== "play" || cur !== 1}>
            <SquareIcon className="size-4" aria-hidden /> Participant stops early
          </button>
          <button type="button" className={btn} onClick={reset} disabled={mode === "idle"}>
            <RotateCcwIcon className="size-4" aria-hidden /> Reset
          </button>
        </div>
        <p className="text-xs text-muted-foreground">
          The stop button works while the Running state plays. Real sessions run 3-5 minutes of exercise between two
          15 second measurements.
        </p>
      </Card>
    </Section>
  );
}
