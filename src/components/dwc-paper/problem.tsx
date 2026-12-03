"use client";

import { cn } from "@/lib/utils";
import { RotateCcwIcon, ArrowRightIcon } from "lucide-react";
import { useState } from "react";
import { DATA } from "./data";
import { Card, Section, amberBox, btn44, chip44, chipOff, chipOn, fmtMs } from "./shared";

const PADS = 6;

function Road({ at }: { at: number }) {
  const W = 340;
  const x = (i: number) => 30 + i * 56;
  const carX = at < 0 ? 4 : x(at) - 22;
  return (
    <svg
      viewBox={`0 0 ${W} 96`}
      role="img"
      aria-label={
        at < 0
          ? `A car at the start of a road with ${PADS} charging pads. No pad has checked it yet.`
          : `A car over pad ${at + 1} of ${PADS}. ${at + 1} pads have checked it.`
      }
      className="w-full"
    >
      <rect x="0" y="52" width={W} height="30" rx="4" className="fill-muted" />
      {Array.from({ length: PADS }, (_, i) => (
        <g key={i}>
          <rect
            x={x(i) - 18}
            y="58"
            width="36"
            height="18"
            rx="3"
            className={cn(i <= at ? "fill-brand" : "fill-muted-foreground/30")}
          />
          <text x={x(i)} y="95" textAnchor="middle" className="fill-muted-foreground font-mono text-[9px]">
            pad {i + 1}
          </text>
          {i <= at ? (
            <text x={x(i)} y="71" textAnchor="middle" className="fill-white text-[11px] font-semibold">
              ok
            </text>
          ) : null}
        </g>
      ))}
      <g style={{ transform: `translateX(${carX}px)` }} className="transition-transform duration-700 motion-reduce:transition-none">
        <rect x="0" y="22" width="44" height="18" rx="6" className="fill-foreground" />
        <rect x="9" y="14" width="24" height="12" rx="4" className="fill-foreground" />
        <circle cx="11" cy="42" r="5" className="fill-background stroke-foreground" strokeWidth="2" />
        <circle cx="33" cy="42" r="5" className="fill-background stroke-foreground" strokeWidth="2" />
      </g>
    </svg>
  );
}

export function Problem() {
  const [at, setAt] = useState(-1);
  const [dev, setDev] = useState<"pi" | "desktop">("pi");
  const [budget, setBudget] = useState(30);
  const auth = DATA[dev].auth.ev_pad_mutual_auth;
  const pct = (auth / budget) * 100;

  return (
    <Section
      id="problem"
      kicker="The problem"
      title="A car, many pads, very little time"
      intro="In dynamic wireless charging a car charges while it drives over pads in the road. Each pad must check that the car is allowed to charge, and it must do that fast."
    >
      <Card className="flex flex-col gap-4">
        <div>
          <h3 className="font-semibold">Drive over the pads</h3>
          <p className="text-sm text-muted-foreground">
            Tap the button. Each pad runs its own check as the car arrives. A car can also join the lane mid-way, so
            the keys cannot depend on starting at pad 1.
          </p>
        </div>
        <Road at={at} />
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className={btn44}
            disabled={at >= PADS - 1}
            onClick={() => setAt((a) => Math.min(PADS - 1, a + 1))}
          >
            {at < 0 ? "Start driving" : "Next pad"}
            <ArrowRightIcon className="size-4" aria-hidden />
          </button>
          <button type="button" className={btn44} onClick={() => setAt(-1)}>
            <RotateCcwIcon className="size-4" aria-hidden />
            Reset
          </button>
        </div>
        <p aria-live="polite" className="text-sm text-muted-foreground">
          {at < 0 ? "No pad has checked the car yet." : `${at + 1} of ${PADS} pads have checked the car.`}
        </p>
      </Card>

      <Card className="flex flex-col gap-4">
        <div>
          <h3 className="font-semibold">The time budget per pad</h3>
          <p className="text-sm text-muted-foreground">
            An earlier draft in the research package assumes about 30 ms of contact per pad at highway speed. That is
            an assumption from that draft. Change it to see how the check fits.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Device">
          {(["pi", "desktop"] as const).map((d) => (
            <button
              key={d}
              type="button"
              aria-pressed={dev === d}
              onClick={() => setDev(d)}
              className={cn(chip44, dev === d ? chipOn : chipOff)}
            >
              {d === "pi" ? "Raspberry Pi" : "Desktop"}
            </button>
          ))}
        </div>

        <label className="flex flex-col gap-1 text-sm">
          <span>
            Contact time per pad: <span className="font-mono font-semibold">{budget} ms</span>
          </span>
          <input
            type="range"
            min={5}
            max={60}
            step={5}
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            className="min-h-11 w-full accent-[var(--brand)]"
          />
        </label>

        <div
          role="img"
          aria-label={`Time bar. The budget is ${budget} milliseconds. EV-pad mutual authentication takes ${fmtMs(auth)}, which is ${pct.toFixed(1)} percent of the budget.`}
        >
          <div className="relative h-8 overflow-hidden rounded-lg bg-muted">
            <div className="absolute inset-y-0 left-0 bg-brand" style={{ width: `${Math.max(pct, 0.6)}%` }} />
          </div>
          <div className="mt-1 flex justify-between font-mono text-[11px] text-muted-foreground">
            <span>0</span>
            <span>{budget} ms</span>
          </div>
        </div>

        <p aria-live="polite" className="text-sm">
          EV-pad mutual authentication: <span className="font-mono font-semibold">{fmtMs(auth)}</span> median, which
          is <span className="font-mono font-semibold">{pct.toFixed(1)} %</span> of {budget} ms.
        </p>
        <p className={amberBox}>
          <strong>Preliminary.</strong>{" "}
          {dev === "pi"
            ? "Raspberry Pi run, pi_results.json, 21 trials, median."
            : "Desktop run, desktop_results.json (x86-64 under WSL2), 21 trials, median."}{" "}
          This is the cost of the cryptographic check only. It does not include radio, coil alignment or network
          time.
        </p>
      </Card>
    </Section>
  );
}
