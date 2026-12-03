"use client";

import { cn } from "@/lib/utils";
import { PauseIcon, PlayIcon, StepForwardIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion";
import { Card, Section, btn, useInView } from "./shared";

type Phase = "move" | "hit" | "debounce" | "reverse";
const RANGE = 20; // degrees each way, illustrative
const HIT_MS = 150;
const DEBOUNCE_MS = 300;
const REVERSE_MS = 250;
const COOLDOWN_MS = 3000;

const STEPS: { id: string; label: string; sub: string }[] = [
  { id: "move", label: "Move", sub: "motors turn the plate" },
  { id: "hit", label: "Limit hit", sub: "switch interrupt" },
  { id: "debounce", label: "Debounce", sub: "300 ms" },
  { id: "reverse", label: "Reverse", sub: "flip motor polarity" },
  { id: "cooldown", label: "Cooldown", sub: "3 s" },
];

type Snap = { angle: number; dir: 1 | -1; phase: Phase; cool: number };
const SNAPS: Snap[] = [
  { angle: 0, dir: 1, phase: "move", cool: 0 },
  { angle: RANGE, dir: 1, phase: "hit", cool: 0 },
  { angle: RANGE, dir: 1, phase: "debounce", cool: 0 },
  { angle: RANGE, dir: -1, phase: "reverse", cool: COOLDOWN_MS },
  { angle: 4, dir: -1, phase: "move", cool: COOLDOWN_MS * 0.6 },
  { angle: -RANGE, dir: -1, phase: "hit", cool: 0 },
];

export function Mechanism() {
  const reduce = useReducedMotionSafe();
  const [ref, inView] = useInView<HTMLDivElement>();
  const [rpm, setRpm] = useState(100);
  const [playing, setPlaying] = useState(true);
  const [snapIdx, setSnapIdx] = useState(0);
  const [view, setView] = useState<Snap>(SNAPS[0]);
  const sim = useRef({ angle: 0, dir: 1 as 1 | -1, phase: "move" as Phase, t: 0, lastRev: -1e9, now: 0 });
  const rpmRef = useRef(rpm);
  useEffect(() => {
    rpmRef.current = rpm;
  }, [rpm]);

  const live = !reduce;

  useEffect(() => {
    if (!live || !playing || !inView) return;
    let raf = 0;
    let last = performance.now();
    const tick = (nowMs: number) => {
      const dt = Math.min(nowMs - last, 60);
      last = nowMs;
      const s = sim.current;
      s.now += dt;
      const speed = rpmRef.current * 0.2; // deg/s, illustrative
      if (s.phase === "move") {
        s.angle += s.dir * speed * (dt / 1000);
        if (Math.abs(s.angle) >= RANGE) {
          s.angle = s.dir * RANGE;
          s.phase = "hit";
          s.t = 0;
        }
      } else {
        s.t += dt;
        if (s.phase === "hit" && s.t >= HIT_MS) {
          s.phase = "debounce";
          s.t = 0;
        } else if (s.phase === "debounce" && s.t >= DEBOUNCE_MS && s.now - s.lastRev >= COOLDOWN_MS) {
          s.dir = (s.dir * -1) as 1 | -1;
          s.lastRev = s.now;
          s.phase = "reverse";
          s.t = 0;
        } else if (s.phase === "reverse" && s.t >= REVERSE_MS) {
          s.phase = "move";
          s.t = 0;
        }
      }
      const cool = Math.max(0, COOLDOWN_MS - (s.now - s.lastRev));
      setView({ angle: s.angle, dir: s.dir, phase: s.phase, cool });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [live, playing, inView]);

  const v = live ? view : SNAPS[snapIdx];
  const angle = v.angle;
  const hitA = v.phase !== "move" && angle >= RANGE - 0.01 && v.phase !== "reverse";
  const hitP = v.phase !== "move" && angle <= -RANGE + 0.01 && v.phase !== "reverse";
  const activeStep = v.phase;
  const coolOn = v.cool > 0;
  const dirLabel = v.dir === 1 ? "toward dorsiflexion (toes up)" : "toward plantarflexion (toes down)";
  const speed = Math.round(rpm * 0.2);

  return (
    <Section
      id="mechanism"
      kicker="Active rehabilitation"
      title="An ankle that reverses itself"
      intro="Two DC motors rock the foot plate up and down in the sagittal plane. Two limit switches mark the ends, and an interrupt-driven state machine flips the motors when one is hit."
    >
      <Card className="flex flex-col gap-4 p-3 sm:p-5">
        <div ref={ref} className="grid items-center gap-4 md:grid-cols-[1.15fr_1fr]">
          <svg
            viewBox="0 0 360 240"
            role="img"
            aria-label={`Side view of a foot plate pivoting at the ankle between two limit switches. Current angle ${angle.toFixed(0)} degrees, moving ${dirLabel}. Phase: ${v.phase}.`}
            className="w-full"
          >
            <path d="M0 214 H360" className="stroke-border" strokeWidth="1" strokeDasharray="2 4" />
            {/* shin */}
            <rect x="118" y="6" width="26" height="104" rx="8" className="fill-muted stroke-border" />
            <text x="10" y="26" className="fill-muted-foreground text-[10px]">
              lower leg
            </text>
            {/* arc of motion */}
            <path
              d="M 290 70 A 160 160 0 0 1 290 150"
              fill="none"
              className="stroke-muted-foreground/30"
              strokeDasharray="3 4"
              transform="translate(0 0)"
            />
            {/* limit switches */}
            <g>
              <rect x="276" y="55" width="30" height="13" rx="3" className={cn(hitA ? "fill-amber-500 stroke-amber-600" : "fill-card stroke-muted-foreground")} strokeWidth="1.5" />
              <text x="356" y="44" textAnchor="end" className="fill-muted-foreground text-[10px]">anterior limit switch</text>
              <rect x="276" y="183" width="30" height="13" rx="3" className={cn(hitP ? "fill-amber-500 stroke-amber-600" : "fill-card stroke-muted-foreground")} strokeWidth="1.5" />
              <text x="356" y="216" textAnchor="end" className="fill-muted-foreground text-[10px]">posterior limit switch</text>
            </g>
            {/* foot, rotating about the ankle pivot (131,112) */}
            <g transform={`rotate(${-angle} 131 112)`} style={{ transition: live ? undefined : "transform .4s ease" }}>
              <path
                d="M 76 120 C 76 100 104 94 131 94 L 196 100 C 252 106 284 114 292 122 Z"
                className="fill-brand/15 stroke-brand"
                strokeWidth="1.5"
              />
              <rect x="72" y="120" width="224" height="14" rx="7" className="fill-brand/40 stroke-brand" strokeWidth="1.5" />
              <text x="188" y="131" textAnchor="middle" className="fill-foreground font-mono text-[8px]">
                foot plate
              </text>
            </g>
            <circle cx="131" cy="112" r="6" className="fill-foreground" />
            <text x="40" y="150" className="fill-muted-foreground text-[10px]">ankle pivot</text>
            <path d="M 70 146 L 124 116" className="stroke-muted-foreground/60" strokeWidth="1" />
            <text x="356" y="16" textAnchor="end" className="fill-foreground text-[10px] font-medium">dorsiflexion (toes up)</text>
            <text x="356" y="234" textAnchor="end" className="fill-foreground text-[10px] font-medium">plantarflexion (toes down)</text>
          </svg>

          <div className="flex flex-col gap-3">
            <div>
              <label htmlFor="rpm" className="flex items-baseline justify-between text-sm font-medium">
                <span>Motor speed</span>
                <span className="font-mono text-brand">{rpm} RPM</span>
              </label>
              <input
                id="rpm"
                type="range"
                min={0}
                max={200}
                step={10}
                value={rpm}
                onChange={(e) => setRpm(Number(e.target.value))}
                aria-valuetext={`${rpm} RPM, illustrative`}
                className="mt-2 h-8 w-full accent-[var(--brand)]"
              />
              <p className="text-xs text-muted-foreground">
                Paper range: 0 to 200 RPM (PWM, 30 kHz, 8-bit). Plate motion here is {speed} degrees per second,
                illustrative only.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {live ? (
                <button type="button" className={btn} onClick={() => setPlaying((p) => !p)} aria-pressed={!playing}>
                  {playing ? <PauseIcon className="size-4" aria-hidden /> : <PlayIcon className="size-4" aria-hidden />}
                  {playing ? "Pause" : "Play"}
                </button>
              ) : (
                <button type="button" className={btn} onClick={() => setSnapIdx((i) => (i + 1) % SNAPS.length)}>
                  <StepForwardIcon className="size-4" aria-hidden /> Next step
                </button>
              )}
              <span className="text-xs text-muted-foreground">
                {live ? "Runs while on screen." : "Motion is off. Step through the logic."}
              </span>
            </div>
          </div>
        </div>

        <ol aria-label="State machine" className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {STEPS.map((s) => {
            const on = s.id === "cooldown" ? coolOn : s.id === activeStep;
            return (
              <li
                key={s.id}
                aria-current={on ? "step" : undefined}
                className={cn(
                  "relative overflow-hidden rounded-lg border px-3 py-2 text-sm transition-colors",
                  on ? "border-brand bg-brand/10" : "bg-card text-muted-foreground",
                  s.id === "cooldown" && "col-span-2 sm:col-span-1",
                )}
              >
                <span className="block font-medium text-foreground">{s.label}</span>
                <span className="block text-xs text-muted-foreground">{s.sub}</span>
                {s.id === "cooldown" ? (
                  <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-1 origin-left bg-amber-500"
                    style={{ transform: `scaleX(${v.cool / COOLDOWN_MS})` }}
                  />
                ) : null}
              </li>
            );
          })}
        </ol>
        <p className="text-xs text-muted-foreground">
          Illustration of the control logic described in the paper. Angles, speeds and switch positions are
          illustrative, not measured. In this model a switch hit during the cooldown waits until the 3 s are over.
        </p>
      </Card>
    </Section>
  );
}
