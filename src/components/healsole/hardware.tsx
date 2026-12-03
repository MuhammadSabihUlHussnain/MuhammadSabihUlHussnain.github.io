"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";
import { Card, Section, chip, chipOff, chipOn } from "./shared";

type PartId = "esp" | "hr" | "temp" | "driver" | "motors" | "limits";

const PARTS: {
  id: PartId;
  name: string;
  model: string;
  iface: string;
  role: string;
  pins: string;
  price: string;
  dot: string;
}[] = [
  {
    id: "esp",
    name: "Microcontroller",
    model: "ESP32-WROOM-32",
    iface: "None listed (Table I shows a dash)",
    role: "Dual-core processor with built-in WiFi and enough GPIO for the sensors and motor control. Runs the Arduino C++ firmware.",
    pins: "See the I2C pins below",
    price: "Not given",
    dot: "bg-sky-500",
  },
  {
    id: "hr",
    name: "Heart rate / SpO2",
    model: "MAX30105",
    iface: "I2C (400 kHz), bus 1",
    role: "Optical pulse oximeter. Red and infrared LEDs with photoplethysmography (PPG) estimate heart rate and blood oxygen saturation.",
    pins: "GPIO 23 (SDA), GPIO 22 (SCL)",
    price: "$5-10",
    dot: "bg-rose-500",
  },
  {
    id: "temp",
    name: "Skin temperature",
    model: "MLX90614",
    iface: "I2C, bus 0",
    role: "Infrared thermopile sensor. Non-contact skin temperature with 0.02 °C resolution.",
    pins: "GPIO 21 (SDA), GPIO 19 (SCL)",
    price: "$10-15",
    dot: "bg-amber-500",
  },
  {
    id: "driver",
    name: "Motor driver",
    model: "L298N dual H-bridge",
    iface: "PWM + GPIO",
    role: "Drives the motors. PWM at 30 kHz with 8-bit resolution gives smooth speed from 0 to 200 RPM; reversing polarity flips the direction.",
    pins: "Not listed in the paper",
    price: "Not given",
    dot: "bg-violet-500",
  },
  {
    id: "motors",
    name: "Motors",
    model: "DC motors (x2)",
    iface: "Parallel configuration",
    role: "Two DC motors wired in parallel move the ankle plate for dorsiflexion and plantarflexion exercise.",
    pins: "Through the L298N",
    price: "Not given",
    dot: "bg-emerald-500",
  },
  {
    id: "limits",
    name: "Limit switches",
    model: "Mechanical (x2)",
    iface: "GPIO interrupt",
    role: "One at the anterior and one at the posterior extreme of ankle motion. Each hit triggers the interrupt-driven direction reversal.",
    pins: "Not listed in the paper",
    price: "Not given",
    dot: "bg-orange-500",
  },
];

function BusView({ sel }: { sel: PartId }) {
  const hot0 = sel === "temp";
  const hot1 = sel === "hr";
  const espHot = sel === "esp";
  const line = (hot: boolean) => (hot ? "stroke-brand" : "stroke-muted-foreground/60");
  return (
    <svg
      viewBox="0 0 480 240"
      role="img"
      aria-label="I2C wiring. Bus 0: GPIO 21 SDA and GPIO 19 SCL to the MLX90614 temperature sensor. Bus 1: GPIO 23 SDA and GPIO 22 SCL at 400 kilohertz to the MAX30105 heart rate and SpO2 sensor."
      className="mx-auto w-full max-w-[460px]"
    >
      <rect
        x="180"
        y="40"
        width="120"
        height="160"
        rx="12"
        className={cn("fill-sky-500/10", espHot ? "stroke-brand" : "stroke-sky-500/60")}
        strokeWidth={espHot ? 3 : 1.5}
      />
      <text x="240" y="112" textAnchor="middle" className="fill-foreground text-[13px] font-semibold">
        ESP32
      </text>
      <text x="240" y="130" textAnchor="middle" className="fill-muted-foreground font-mono text-[10px]">
        WROOM-32
      </text>

      {/* bus 1: top, to the right? keep left = bus 0 temp, right = bus 1 hr */}
      {[
        { y: 70, pin: "GPIO 21", sig: "SDA", hot: hot0, side: "L" },
        { y: 95, pin: "GPIO 19", sig: "SCL", hot: hot0, side: "L" },
        { y: 70, pin: "GPIO 23", sig: "SDA", hot: hot1, side: "R" },
        { y: 95, pin: "GPIO 22", sig: "SCL", hot: hot1, side: "R" },
      ].map((w) => {
        const left = w.side === "L";
        const x1 = left ? 180 : 300;
        const x2 = left ? 92 : 388;
        return (
          <g key={w.pin}>
            <line x1={x1} x2={x2} y1={w.y} y2={w.y} strokeWidth={w.hot ? 2.5 : 1.6} className={line(w.hot)} />
            <text
              x={left ? 136 : 344}
              y={w.y - 5}
              textAnchor="middle"
              className="fill-muted-foreground font-mono text-[10px]"
            >
              {w.pin} {w.sig}
            </text>
          </g>
        );
      })}

      <rect
        x="8"
        y="48"
        width="84"
        height="68"
        rx="8"
        className={cn("fill-amber-500/10", hot0 ? "stroke-brand" : "stroke-amber-500/60")}
        strokeWidth={hot0 ? 3 : 1.5}
      />
      <text x="50" y="78" textAnchor="middle" className="fill-foreground text-[11px] font-semibold">
        MLX90614
      </text>
      <text x="50" y="94" textAnchor="middle" className="fill-muted-foreground text-[9px]">
        skin temp
      </text>
      <rect
        x="388"
        y="48"
        width="84"
        height="68"
        rx="8"
        className={cn("fill-rose-500/10", hot1 ? "stroke-brand" : "stroke-rose-500/60")}
        strokeWidth={hot1 ? 3 : 1.5}
      />
      <text x="430" y="78" textAnchor="middle" className="fill-foreground text-[11px] font-semibold">
        MAX30105
      </text>
      <text x="430" y="94" textAnchor="middle" className="fill-muted-foreground text-[9px]">
        HR + SpO2
      </text>

      <text x="50" y="150" textAnchor="middle" className="fill-foreground text-[12px] font-semibold">
        I2C bus 0
      </text>
      <text x="430" y="150" textAnchor="middle" className="fill-foreground text-[12px] font-semibold">
        I2C bus 1
      </text>
      <text x="430" y="166" textAnchor="middle" className="fill-muted-foreground font-mono text-[10px]">
        400 kHz
      </text>
      <text x="240" y="226" textAnchor="middle" className="fill-muted-foreground text-[10px]">
        Separate buses reduce communication conflicts
      </text>
    </svg>
  );
}

export function Hardware() {
  const [sel, setSel] = useState<PartId>("hr");
  const p = PARTS.find((x) => x.id === sel)!;
  return (
    <Section
      id="hardware"
      kicker="Hardware"
      title="Six parts, two buses"
      intro="Table I of the paper as a map. Tap a part to see what it does and how it connects. Sensor modules were chosen for low cost, to test whether affordable monitoring is feasible."
    >
      <Card className="flex flex-col gap-4">
        <div role="group" aria-label="Hardware components" className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {PARTS.map((x) => (
            <button
              key={x.id}
              type="button"
              aria-pressed={sel === x.id}
              onClick={() => setSel(x.id)}
              className={cn(chip, sel === x.id ? chipOn : chipOff)}
            >
              <span className="flex items-center gap-2">
                <span className={cn("size-2.5 shrink-0 rounded-full", x.dot)} aria-hidden />
                <span className="text-xs text-muted-foreground">{x.name}</span>
              </span>
              <span className="mt-0.5 block font-mono text-[13px] font-medium text-foreground">{x.model}</span>
            </button>
          ))}
        </div>

        <div aria-live="polite" className="rounded-lg border bg-muted/40 p-4">
          <h3 className="font-semibold">
            {p.name}: <span className="font-mono text-[15px]">{p.model}</span>
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed">{p.role}</p>
          <dl className="mt-3 grid grid-cols-1 gap-2 text-sm sm:grid-cols-3">
            {[
              ["Interface", p.iface],
              ["Pins", p.pins],
              ["Price range", p.price],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="font-mono text-xs uppercase tracking-wide text-muted-foreground">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h3 className="mb-1 text-sm font-semibold">The two I2C buses</h3>
          <BusView sel={sel} />
        </div>
      </Card>
    </Section>
  );
}
