"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion";
import { Card, Section, useInView } from "./shared";

type NodeId = "sensors" | "esp" | "gateway" | "broker" | "api" | "db" | "dash" | "stream" | "analytics";

type Info = {
  label: string;
  sub: string;
  tone: string;
  title: string;
  rows: [string, string][];
  note?: string;
};

const INFO: Record<NodeId, Info> = {
  sensors: {
    label: "Sensors",
    sub: "MAX30105 + MLX90614",
    tone: "emerald",
    title: "Sensors on the insole",
    rows: [
      ["Components", "MAX30105 optical heart rate / SpO2 (PPG, red + IR LEDs); MLX90614 infrared skin temperature"],
      ["Interface", "I2C, one bus per sensor (bus 1 and bus 0)"],
      ["Resolution", "MLX90614: 0.02 °C"],
      ["Cost", "MAX30105 $5-10, MLX90614 $10-15"],
    ],
  },
  esp: {
    label: "ESP32 / WiFi",
    sub: "ESP32-WROOM-32",
    tone: "sky",
    title: "ESP32 firmware and WiFi",
    rows: [
      ["Firmware", "Arduino C++: WiFiManager (captive portal), PubSubClient, ArduinoJson, NTP time"],
      ["Telemetry", "1 Hz: heart rate, SpO2, temperature, ISO 8601 timestamp"],
      ["Also drives", "Two DC motors and two limit switches"],
      ["Commands", "Motor commands arrive on subscribed MQTT topics"],
    ],
  },
  gateway: {
    label: "Cloud Gateway",
    sub: "device to cloud",
    tone: "violet",
    title: "Cloud gateway",
    rows: [
      ["Role", "Sits between the ESP32 and the broker in Fig. 1"],
      ["Link", "Encrypted: MQTT over TLS, port 8883"],
    ],
    note: "The paper draws this block in Fig. 1 but does not describe it further in the text.",
  },
  broker: {
    label: "MQTT Broker",
    sub: "HiveMQ Cloud",
    tone: "violet",
    title: "MQTT broker",
    rows: [
      ["Service", "HiveMQ Cloud"],
      ["Protocol", "MQTT over TLS, port 8883"],
      ["Traffic", "Telemetry up to the server; motor commands back down to the device"],
    ],
  },
  api: {
    label: "FastAPI Server",
    sub: "Python backend",
    tone: "brand",
    title: "FastAPI backend",
    rows: [
      ["Stack", "Python, FastAPI, Paho-MQTT (subscribes to telemetry, publishes motor commands)"],
      ["Auth", "Firebase Authentication with JWT verification"],
      ["Live data", "WebSocket endpoints stream telemetry to the dashboard"],
      ["Sessions", "Runs the four-state session workflow"],
    ],
  },
  db: {
    label: "PostgreSQL DB",
    sub: "SQLAlchemy ORM",
    tone: "amber",
    title: "PostgreSQL database",
    rows: [
      ["Access", "SQLAlchemy ORM"],
      ["Stores", "User profiles, session data, sensor readings"],
      ["Link to server", "Two-way arrow in Fig. 1 (the server reads and writes)"],
    ],
  },
  dash: {
    label: "Web Dashboard",
    sub: "live + history",
    tone: "brand",
    title: "Web interface",
    rows: [
      ["Live", "Real-time sensor data over WebSocket"],
      ["Controls", "Start and stop sessions, drive the motors"],
      ["History", "Visualises historical trends"],
      ["Goal", "Research reliability and clarity"],
    ],
  },
  stream: {
    label: "Stream Processor",
    sub: "future use",
    tone: "slate",
    title: "Stream processor",
    rows: [["Role", "Drawn in Fig. 1 as a consumer of the server's data"]],
    note: "The paper does not describe it in the text. It says the modular design supports future analytics or machine learning.",
  },
  analytics: {
    label: "Data Analytics",
    sub: "future use",
    tone: "slate",
    title: "Data analytics",
    rows: [["Role", "Drawn in Fig. 1 as a consumer of the server's data"]],
    note: "The paper does not describe it in the text. It says the modular design supports future analytics or machine learning.",
  },
};

const TONES: Record<string, string> = {
  emerald: "border-emerald-500/50 bg-emerald-500/10",
  sky: "border-sky-500/50 bg-sky-500/10",
  violet: "border-violet-500/50 bg-violet-500/10",
  brand: "border-brand/50 bg-brand/10",
  amber: "border-amber-500/50 bg-amber-500/10",
  slate: "border-border bg-muted",
};

type Box = { x: number; y: number; w: number; h: number };
type Layout = {
  W: number;
  H: number;
  boxes: Record<NodeId, Box>;
  edges: string[];
  fwd: string;
  cmd: string;
  cmdEdges: string[];
};

const DESK: Layout = (() => {
  const w = 122,
    h = 56,
    xs = [20, 163, 306, 449, 592];
  const row1 = 10,
    row2 = 175;
  const boxes = {
    sensors: { x: xs[0], y: row1, w, h },
    esp: { x: xs[1], y: row1, w, h },
    gateway: { x: xs[2], y: row1, w, h },
    broker: { x: xs[3], y: row1, w, h },
    api: { x: xs[4], y: row1, w, h },
    db: { x: 592, y: row2, w, h },
    dash: { x: 449, y: row2, w, h },
    stream: { x: 306, y: row2, w, h },
    analytics: { x: 163, y: row2, w, h },
  } as Record<NodeId, Box>;
  const mid = row1 + 20;
  const edges = [0, 1, 2, 3].map((i) => `M ${xs[i] + w} ${mid} H ${xs[i + 1] - 4}`);
  const apiBottom = `${xs[4] + 50}`;
  edges.push(`M ${apiBottom} ${row1 + h} V ${row2 - 4}`);
  edges.push(`M ${xs[4] + 30} ${row1 + h} C ${xs[4] + 30} 120 ${xs[3] + 61} 120 ${xs[3] + 61} ${row2 - 4}`);
  edges.push(`M ${xs[4] + 20} ${row1 + h} C ${xs[4] + 20} 110 ${xs[2] + 61} 110 ${xs[2] + 61} ${row2 - 4}`);
  edges.push(`M ${xs[4] + 10} ${row1 + h} C ${xs[4] + 10} 100 ${xs[1] + 61} 100 ${xs[1] + 61} ${row2 - 4}`);
  const cm = row1 + 40;
  return {
    W: 734,
    H: 251,
    boxes,
    edges,
    fwd: `M ${xs[0] + 20} ${mid} H ${xs[4] + 30} C ${xs[4] + 30} 120 ${xs[3] + 51} 120 ${xs[3] + 51} ${row2 + 20}`,
    cmd: `M ${xs[3] + 71} ${row2 + 5} C ${xs[3] + 71} 125 ${xs[4] + 90} 110 ${xs[4] + 90} ${cm} H ${xs[1] + 100}`,
    cmdEdges: [0, 1, 2, 3].map((i) => `M ${xs[i + 1] - 4} ${cm} H ${xs[i] + w + 2}`),
  };
})();

const MOB: Layout = (() => {
  const W = 340,
    w = 296,
    h = 46,
    x = 22;
  const ys = [8, 70, 132, 194, 256];
  const names: NodeId[] = ["sensors", "esp", "gateway", "broker", "api"];
  const boxes = {} as Record<NodeId, Box>;
  names.forEach((n, i) => (boxes[n] = { x, y: ys[i], w, h }));
  const outs: NodeId[] = ["dash", "db", "stream", "analytics"];
  const oy = [340, 398, 456, 514];
  outs.forEach((n, i) => (boxes[n] = { x, y: oy[i], w, h }));
  const edges = [0, 1, 2, 3].map((i) => `M 110 ${ys[i] + h} V ${ys[i + 1] - 4}`);
  edges.push(`M 110 ${ys[4] + h} V ${oy[0] - 4}`);
  edges.push(`M 12 ${ys[4] + h - 6} H 6 V ${oy[3] + 23} H ${x - 4}`);
  outs.slice(1, 3).forEach((_, i) => edges.push(`M 6 ${oy[i + 1] + 23} H ${x - 4}`));
  const cx = 230;
  return {
    W,
    H: 570,
    boxes,
    edges,
    fwd: `M 110 ${ys[0] + 20} V ${oy[0] + 24}`,
    cmd: `M ${cx} ${oy[0] + 4} V ${ys[1] + 30}`,
    cmdEdges: [0, 1, 2, 3].map((i) => `M ${cx} ${ys[i + 1] - 3} V ${ys[i] + h + 2}`),
  };
})();

function Diagram({
  layout,
  className,
  sel,
  setSel,
  animate,
}: {
  layout: Layout;
  className: string;
  sel: NodeId;
  setSel: (n: NodeId) => void;
  animate: boolean;
}) {
  const { W, H, boxes } = layout;
  const ids = Object.keys(boxes) as NodeId[];
  return (
    <div className={cn("relative mx-auto w-full", className)} style={{ aspectRatio: `${W} / ${H}` }}>
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full" aria-hidden focusable="false">
        <defs>
          <marker id={`arr-${W}`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0 0 L8 4 L0 8 z" className="fill-muted-foreground" />
          </marker>
          <marker id={`arrc-${W}`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0 0 L8 4 L0 8 z" className="fill-amber-500" />
          </marker>
        </defs>
        {layout.edges.map((d, i) => (
          <path key={i} d={d} fill="none" strokeWidth={1.6} className="stroke-muted-foreground/70" markerEnd={`url(#arr-${W})`} />
        ))}
        {layout.cmdEdges.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            strokeWidth={1.6}
            strokeDasharray="4 4"
            className="stroke-amber-500"
            markerEnd={`url(#arrc-${W})`}
          />
        ))}
        {/* db <-> server second arrowhead */}
        {animate ? (
          <>
            {[0, 1, 2, 3, 4].map((i) => (
              <circle key={`p${i}`} r={4.5} className="fill-brand" opacity={0}>
                <animateMotion dur="5s" begin={`${i}s`} repeatCount="indefinite" path={layout.fwd} />
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.04;0.96;1" dur="5s" begin={`${i}s`} repeatCount="indefinite" />
              </circle>
            ))}
            <circle r={4.5} className="fill-amber-500" opacity={0}>
              <animateMotion dur="5s" begin="2.5s" repeatCount="indefinite" path={layout.cmd} />
              <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.04;0.96;1" dur="5s" begin="2.5s" repeatCount="indefinite" />
            </circle>
          </>
        ) : null}
      </svg>
      {ids.map((id) => {
        const b = boxes[id];
        const on = sel === id;
        return (
          <div
            key={id}
            style={{
              left: `${(b.x / W) * 100}%`,
              top: `${(b.y / H) * 100}%`,
              width: `${(b.w / W) * 100}%`,
              height: `${(b.h / H) * 100}%`,
            }}
            className="absolute rounded-lg bg-card"
          >
            <button
              type="button"
              aria-pressed={on}
              aria-label={`${INFO[id].label}, ${INFO[id].sub}`}
              onClick={() => setSel(id)}
              onMouseEnter={() => setSel(id)}
              className={cn(
                "flex size-full flex-col items-center justify-center rounded-lg border px-1 text-center leading-tight transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
                TONES[INFO[id].tone],
                on && "ring-2 ring-brand shadow-md",
              )}
            >
              <span className="text-[11px] font-semibold sm:text-xs">{INFO[id].label}</span>
              <span className="hidden font-mono text-[10px] text-muted-foreground sm:block">{INFO[id].sub}</span>
            </button>
          </div>
        );
      })}
    </div>
  );
}

export function Architecture() {
  const [sel, setSel] = useState<NodeId>("esp");
  const reduce = useReducedMotionSafe();
  const [ref, inView] = useInView<HTMLDivElement>();
  const [paused, setPaused] = useState(false);
  const animate = !reduce && inView && !paused;
  const info = INFO[sel];
  return (
    <Section
      id="architecture"
      kicker="How it works"
      title="From the foot to the browser"
      intro="Fig. 1 of the paper, rebuilt. Tap a block for its role, protocol and numbers. Blue dots are telemetry, one per second. Dashed amber dots are commands going back to the device."
    >
      <Card className="flex flex-col gap-4 p-3 sm:p-5">
        <div ref={ref}>
          <Diagram layout={MOB} className="max-w-[360px] md:hidden" sel={sel} setSel={setSel} animate={animate} />
          <Diagram layout={DESK} className="hidden md:block" sel={sel} setSel={setSel} animate={animate} />
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-brand" aria-hidden /> telemetry, 1 Hz
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-amber-500" aria-hidden /> motor command
          </span>
          {!reduce ? (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
              className="ml-auto rounded-md border px-2.5 py-1 hover:bg-muted focus-visible:outline-2 focus-visible:outline-brand"
            >
              {paused ? "Resume animation" : "Pause animation"}
            </button>
          ) : (
            <span className="ml-auto">Animation off (reduced motion)</span>
          )}
        </div>
        <div aria-live="polite" className="rounded-lg border bg-muted/40 p-4">
          <h3 className="font-semibold">{info.title}</h3>
          <dl className="mt-2 grid gap-x-4 gap-y-1.5 text-sm sm:grid-cols-[7rem_1fr]">
            {info.rows.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="font-mono text-xs uppercase tracking-wide text-muted-foreground sm:pt-0.5">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          {info.note ? <p className="mt-3 text-xs text-muted-foreground">{info.note}</p> : null}
        </div>
      </Card>
    </Section>
  );
}
