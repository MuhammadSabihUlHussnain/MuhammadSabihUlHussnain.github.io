"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";
import { Card, Section, chip, chipOff, chipOn } from "./shared";

/* ---------- (a) validity funnel ---------- */

const FILTERS = [
  {
    id: "hr",
    name: "Heart rate",
    range: "50-140 bpm",
    lo: 50,
    hi: 140,
    min: 0,
    max: 200,
    why: "Screens out heart rate values that a person at rest or in mild exercise could not have. Optical PPG is sensitive to skin contact pressure, positioning and motion.",
  },
  {
    id: "spo2",
    name: "SpO2",
    range: "90-100 %",
    lo: 90,
    hi: 100,
    min: 70,
    max: 100,
    why: "Keeps oxygen saturation readings in the physiologically valid band. Poor sensor-skin contact corrupts the red and infrared signal.",
  },
  {
    id: "temp",
    name: "Temperature",
    range: "25-38 °C",
    lo: 25,
    hi: 38,
    min: 15,
    max: 45,
    why: "Keeps skin temperature in a plausible band. The infrared sensor reads the skin without touching it.",
  },
] as const;

function Funnel() {
  const [on, setOn] = useState<Record<string, boolean>>({ hr: true, spo2: true, temp: true });
  const [focus, setFocus] = useState<string>("hr");
  const f = FILTERS.find((x) => x.id === focus)!;
  const all = FILTERS.every((x) => on[x.id]);
  return (
    <Card className="flex flex-col gap-4">
      <div>
        <h3 className="font-semibold">Fifteen sessions in, six valid out</h3>
        <p className="text-sm text-muted-foreground">
          All 15 sessions sent data through the whole pipeline. A session counts as valid only if it passes the
          filter for all three sensors.
        </p>
      </div>

      <div
        role="img"
        aria-label="Funnel. 15 of 15 sessions transmitted end to end. 6 of 15 sessions, 40 percent, met validity criteria on all three sensors."
        className="flex flex-col gap-2"
      >
        <div className="rounded-lg bg-muted px-3 py-2 text-sm">
          <div className="flex justify-between">
            <span>Transmitted end to end</span>
            <span className="font-mono font-semibold">15 / 15</span>
          </div>
          <div className="mt-2 grid gap-1" style={{ gridTemplateColumns: "repeat(15, minmax(0, 1fr))" }}>
            {Array.from({ length: 15 }, (_, i) => (
              <span
                key={i}
                className={cn(
                  "aspect-square rounded-[4px] transition-colors duration-500",
                  all && i < 6 ? "bg-brand" : "bg-muted-foreground/30",
                )}
              />
            ))}
          </div>
        </div>
        <div
          className={cn(
            "rounded-lg border px-3 py-2 text-sm transition-all duration-500",
            all ? "border-brand bg-brand/10" : "border-dashed bg-card text-muted-foreground",
          )}
          style={{ width: all ? "40%" : "100%", minWidth: "13.5rem" }}
        >
          <div className="whitespace-nowrap font-mono text-base font-semibold">{all ? "6 valid (40 %)" : "?"}</div>
          <div className="text-xs">{all ? "valid on all three sensors" : "only the full filter set is reported"}</div>
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-medium">Validity filter (tap to inspect, switch to turn off)</p>
        <div className="grid gap-2 sm:grid-cols-3">
          {FILTERS.map((x) => (
            <div key={x.id} className={cn("rounded-lg border p-2", focus === x.id ? "border-brand" : "")}>
              <button
                type="button"
                aria-pressed={focus === x.id}
                onClick={() => setFocus(x.id)}
                className={cn(chip, "w-full", focus === x.id ? chipOn : chipOff)}
              >
                <span className="block text-xs text-muted-foreground">{x.name}</span>
                <span className="block font-mono text-sm font-medium text-foreground">{x.range}</span>
              </button>
              <label className="mt-2 flex min-h-8 cursor-pointer items-center gap-2 px-1 text-xs text-muted-foreground">
                <input
                  type="checkbox"
                  checked={on[x.id]}
                  onChange={(e) => setOn((s) => ({ ...s, [x.id]: e.target.checked }))}
                  className="size-4 accent-[var(--brand)]"
                />
                Filter on
              </label>
            </div>
          ))}
        </div>

        <div aria-live="polite" className="mt-3 rounded-lg border bg-muted/40 p-4 text-sm">
          <svg viewBox="0 0 300 36" className="mb-2 w-full max-w-sm" role="img" aria-label={`Accepted band for ${f.name}: ${f.range}`}>
            <rect x="0" y="14" width="300" height="8" rx="4" className="fill-muted-foreground/25" />
            <rect
              x={((f.lo - f.min) / (f.max - f.min)) * 300}
              y="10"
              width={((f.hi - f.lo) / (f.max - f.min)) * 300}
              height="16"
              rx="4"
              className={on[f.id] ? "fill-brand" : "fill-muted-foreground/40"}
            />
          </svg>
          <p>
            <span className="font-semibold">{f.name}, {f.range}.</span> {f.why}
          </p>
          {!on[f.id] ? (
            <p className="mt-2 text-xs text-muted-foreground">
              Switched off here for exploration. The paper reports results only for all three filters together, not
              per filter, so no other count is shown.
            </p>
          ) : null}
        </div>
      </div>
      <p className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-sm">
        Invalid readings came from intermittent sensor-skin contact, not from communication or software errors.
      </p>
    </Card>
  );
}

/* ---------- (b) baseline vs post ---------- */

type Metric = {
  id: string;
  name: string;
  unit: string;
  base: [number, number];
  post: [number, number];
  delta: string;
  min: number;
  max: number;
  ticks: number[];
  dp: number;
};

const METRICS: Metric[] = [
  { id: "hr", name: "Heart rate", unit: "bpm", base: [74.3, 11.9], post: [79.0, 11.9], delta: "+4.7", min: 50, max: 100, ticks: [50, 75, 100], dp: 1 },
  { id: "spo2", name: "SpO2", unit: "%", base: [95.8, 0.5], post: [96.7, 1.0], delta: "+0.9", min: 94, max: 99, ticks: [94, 96, 98], dp: 1 },
  { id: "temp", name: "Temperature", unit: "°C", base: [36.5, 0.3], post: [36.5, 0.5], delta: "0.0", min: 35.5, max: 37.5, ticks: [35.5, 36.5, 37.5], dp: 1 },
];

function BarChart({ m, spread }: { m: Metric; spread: boolean }) {
  const W = 220,
    H = 192,
    T = 14,
    B = 150,
    L = 40;
  const y = (v: number) => B - ((v - m.min) / (m.max - m.min)) * (B - T);
  const bars = [
    { k: "Baseline", d: m.base, x: 62, cls: "fill-muted-foreground/45" },
    { k: "Post", d: m.post, x: 132, cls: "fill-brand" },
  ];
  const label = `${m.name}, valid sessions. Baseline ${m.base[0].toFixed(1)} plus or minus ${m.base[1].toFixed(1)} ${m.unit}. Post-exercise ${m.post[0].toFixed(1)} plus or minus ${m.post[1].toFixed(1)} ${m.unit}. Change ${m.delta} ${m.unit}. Axis starts at ${m.min}, not zero.`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="mx-auto w-full max-w-[250px] sm:max-w-none">
      {m.ticks.map((t) => (
        <g key={t}>
          <line x1={L} x2={W - 6} y1={y(t)} y2={y(t)} className="stroke-border" />
          <text x={L - 5} y={y(t) + 3} textAnchor="end" className="fill-muted-foreground font-mono text-[9px]">
            {t}
          </text>
        </g>
      ))}
      {bars.map((b) => (
        <g key={b.k}>
          <rect x={b.x} y={y(b.d[0])} width="42" height={B - y(b.d[0])} rx="3" className={b.cls} />
          <g style={{ opacity: spread ? 1 : 0, transition: "opacity .3s" }} className="stroke-foreground" strokeWidth="1.6">
            <line x1={b.x + 21} x2={b.x + 21} y1={y(Math.min(m.max, b.d[0] + b.d[1]))} y2={y(Math.max(m.min, b.d[0] - b.d[1]))} />
            <line x1={b.x + 12} x2={b.x + 30} y1={y(Math.min(m.max, b.d[0] + b.d[1]))} y2={y(Math.min(m.max, b.d[0] + b.d[1]))} />
            <line x1={b.x + 12} x2={b.x + 30} y1={y(Math.max(m.min, b.d[0] - b.d[1]))} y2={y(Math.max(m.min, b.d[0] - b.d[1]))} />
          </g>
          <text x={b.x + 21} y={B + 14} textAnchor="middle" className="fill-muted-foreground text-[10px]">
            {b.k}
          </text>
          <text x={b.x + 21} y={B + 27} textAnchor="middle" className="fill-foreground font-mono text-[11px] font-semibold">
            {b.d[0].toFixed(m.dp)}
          </text>
        </g>
      ))}
      <line x1={L} x2={W - 6} y1={B} y2={B} className="stroke-muted-foreground" />
      <text x={L} y={H - 3} className="fill-muted-foreground text-[8px]">axis starts at {m.min}, not zero</text>
    </svg>
  );
}

function Compare() {
  const [spread, setSpread] = useState(false);
  return (
    <Card className="flex flex-col gap-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold">Before and after exercise</h3>
          <p className="text-sm text-muted-foreground">Table II: mean from the 6 valid sessions, with the standard deviation (SD) as printed.</p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={spread}
          onClick={() => setSpread((s) => !s)}
          className={cn(
            "inline-flex min-h-10 items-center gap-2 rounded-full border px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
            spread ? "border-brand bg-brand/10" : "bg-card hover:bg-muted",
          )}
        >
          <span className={cn("relative h-5 w-9 rounded-full transition-colors", spread ? "bg-brand" : "bg-muted-foreground/40")} aria-hidden>
            <span className={cn("absolute top-0.5 size-4 rounded-full bg-white transition-all", spread ? "left-[18px]" : "left-0.5")} />
          </span>
          Show spread (±SD)
        </button>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {METRICS.map((m) => (
          <div key={m.id} className="rounded-lg border bg-background p-3">
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-medium">{m.name}</span>
              <span className="font-mono text-xs text-muted-foreground">{m.unit}</span>
            </div>
            <BarChart m={m} spread={spread} />
            <p className="text-center text-sm">
              <span className="font-mono font-semibold">Δ {m.delta}</span>
              {spread ? (
                <span className="block font-mono text-[11px] text-muted-foreground">
                  ±{m.base[1].toFixed(1)} → ±{m.post[1].toFixed(1)}
                </span>
              ) : null}
            </p>
          </div>
        ))}
      </div>
      <div aria-live="polite" className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-sm">
        {spread ? (
          <>
            <strong>Read with care.</strong> The heart rate change is +4.7 bpm, but the SD is 11.9 bpm, larger than
            the change itself. The bars overlap. The paper calls the rise consistent with mild activity. It does not
            claim a clinical effect.
          </>
        ) : (
          <>
            <strong>Small sample.</strong> These means come from only 6 valid sessions. Turn on the spread to see how
            much the values vary.
          </>
        )}
      </div>
    </Card>
  );
}

/* ---------- (c) reliability ---------- */

const TILES = [
  { v: "1 Hz", l: "sustained in all sessions" },
  { v: ">99 %", l: "packet delivery (no significant loss observed)" },
  { v: "<500 ms", l: "end-to-end latency, device to dashboard" },
  { v: "100 %", l: "motor commands acknowledged" },
];

function Reliability() {
  return (
    <Card className="flex flex-col gap-3">
      <h3 className="font-semibold">Did the plumbing hold up?</h3>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {TILES.map((t) => (
          <li key={t.v} className="rounded-lg border bg-background p-3">
            <p className="font-mono text-xl font-semibold text-brand">{t.v}</p>
            <p className="mt-1 text-xs leading-snug text-muted-foreground">{t.l}</p>
          </li>
        ))}
      </ul>
      <p className="text-sm text-muted-foreground">
        6,880 readings were captured and stored over 15 sessions, with no critical system failures. Delivery was
        above 99 %, so this page does not say &quot;no loss&quot;.
      </p>
    </Card>
  );
}

export function Results() {
  return (
    <Section
      id="results"
      kicker="Validation"
      title="What the tests showed"
      intro="Five participants, seated, 15 sessions. Each session: 15 s baseline, 3-5 min of motor-assisted exercise, 15 s after. The aim was to test the architecture, not to prove medical accuracy."
    >
      <Funnel />
      <Compare />
      <Reliability />
      <p className="text-xs text-muted-foreground">
        Convenience sample of five people from the university community: four undergraduates aged 20-24 and one adult
        aged 42, all with informed consent. Only aggregate numbers are shown on this page.
      </p>
    </Section>
  );
}
