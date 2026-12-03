"use client";

import { animate } from "motion/react";
import { PlayIcon, RotateCcwIcon } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion";

const PADS = [40, 95, 150, 205];
const CAR_START = -34;
const CAR_END = 250;
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

type Phase = "idle" | "playing" | "done";

export function DwcExplainer() {
  const reduce = useReducedMotionSafe();
  const [phase, setPhase] = useState<Phase>(reduce ? "done" : "idle");
  const [lit, setLit] = useState<number[]>(reduce ? PADS.map((_, i) => i) : []);
  const [shake, setShake] = useState<number | null>(null);
  const [carX, setCarX] = useState(reduce ? 95 : CAR_START);
  const box = useRef<HTMLDivElement>(null);
  const run = useRef(0);
  const started = useRef(false);

  const play = useCallback(async () => {
    const id = ++run.current;
    const alive = () => run.current === id;
    setPhase("playing");
    setLit([]);
    setShake(null);
    setCarX(CAR_START);
    await wait(60);
    let x = CAR_START;
    for (let i = 0; i < PADS.length; i++) {
      const target = PADS[i] - 28;
      await new Promise<void>((res) => {
        animate(x, target, {
          duration: 0.75,
          ease: "easeInOut",
          onUpdate: (v) => alive() && setCarX(v),
          onComplete: res,
        });
      });
      if (!alive()) return;
      x = target;
      setShake(i);
      await wait(650);
      if (!alive()) return;
      setShake(null);
      setLit((l) => [...l, i]);
      await wait(250);
      if (!alive()) return;
    }
    await new Promise<void>((res) => {
      animate(x, CAR_END, {
        duration: 0.8,
        ease: "easeIn",
        onUpdate: (v) => alive() && setCarX(v),
        onComplete: res,
      });
    });
    if (alive()) setPhase("done");
  }, []);

  // Start once, when the box scrolls into view. Not for reduced motion.
  useEffect(() => {
    if (reduce) return;
    const el = box.current;
    if (!el || started.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !started.current) {
          started.current = true;
          io.disconnect();
          void play();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduce, play]);

  useEffect(() => () => {
    run.current++;
  }, []);

  const top = 64; // road surface
  const padY = 88;
  return (
    <div ref={box} className="rounded-xl border bg-muted/30 p-3">
      <svg
        viewBox="0 26 240 84"
        className="block w-full"
        role="img"
        aria-label="A cutaway of a road with four charging pads under it. A car drives over them. At each pad, the car and the pad check each other, then the pad lights up and charges the car."
      >
        <rect x={0} y={top} width={240} height={44} className="fill-muted-foreground/20" />
        <line x1={0} x2={240} y1={top} y2={top} className="stroke-muted-foreground/60" strokeWidth={2} />
        {PADS.map((px, i) => {
          const on = lit.includes(i);
          return (
            <g key={px}>
              {on ? (
                <rect x={px - 23} y={padY - 5} width={46} height={24} rx={7} className="fill-brand/25" />
              ) : null}
              <rect
                x={px - 17}
                y={padY}
                width={34}
                height={14}
                rx={4}
                className={on ? "fill-brand" : "fill-card stroke-muted-foreground/60"}
                strokeWidth={1.5}
                style={{ transition: "fill 0.3s" }}
              />
              {on ? (
                <path
                  d={`M${px + 2} ${padY + 2} l-6 6 h4.5 l-1.5 5 l6.5 -7 h-4.5z`}
                  className="fill-white"
                />
              ) : null}
            </g>
          );
        })}

        {shake !== null ? (
          <g>
            <path
              d={`M${PADS[shake] - 7} ${padY - 4} v-16 m-4 5 l4 -6 l4 6`}
              fill="none"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="stroke-brand"
            >
              <animate attributeName="opacity" values="0.2;1;0.2" dur="0.5s" repeatCount="indefinite" />
            </path>
            <path
              d={`M${PADS[shake] + 7} ${padY - 20} v16 m-4 -5 l4 6 l4 -6`}
              fill="none"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="stroke-foreground"
            >
              <animate attributeName="opacity" values="1;0.2;1" dur="0.5s" repeatCount="indefinite" />
            </path>
          </g>
        ) : null}

        <g transform={`translate(${carX} ${top - 30})`}>
          <path
            d="M2 24 V16 q0 -3 3 -4 l7 -2 l7 -8 q2 -2 5 -2 h10 q4 0 6 3 l6 7 l8 2 q3 1 3 4 V24 z"
            className="fill-foreground"
          />
          <path d="M20 9 l4 -5 h9 l5 6 z" className="fill-background" opacity={0.85} />
          <circle cx={13} cy={25} r={5} className="fill-foreground stroke-card" strokeWidth={2} />
          <circle cx={42} cy={25} r={5} className="fill-foreground stroke-card" strokeWidth={2} />
        </g>
      </svg>

      <div className="mt-1 flex items-center justify-between gap-3">
        <p className="text-sm leading-snug text-muted-foreground">
          Each pad and the car check each other before charging starts.
        </p>
        <button
          type="button"
          onClick={() => void play()}
          disabled={phase === "playing"}
          className="inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border bg-background px-3.5 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-brand disabled:cursor-default disabled:opacity-50"
        >
          {phase === "idle" ? (
            <PlayIcon className="size-4" aria-hidden />
          ) : (
            <RotateCcwIcon className="size-4" aria-hidden />
          )}
          {phase === "idle" ? "Play" : "Replay"}
        </button>
      </div>
    </div>
  );
}
