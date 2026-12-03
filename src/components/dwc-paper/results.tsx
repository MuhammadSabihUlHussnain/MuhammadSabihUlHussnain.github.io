"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";
import { DATA } from "./data";
import { Card, Section, Tag, amberBox, chip44, chipOff, chipOn, fmtB, fmtMs } from "./shared";

type Dev = "desktop" | "pi";

const DEV_NOTE: Record<Dev, string> = {
  desktop:
    "Desktop: desktop_results.json, x86-64 under WSL2, g++ 15.2.0 with -O2, generated 2026-06-21, 21 trials per point, median.",
  pi: "Raspberry Pi: pi_results.json, 4-core Cortex-A53 (aarch64, up to 1.4 GHz, 906 MiB RAM), g++ 14.2.0 with -O2, generated 2026-06-21 (UTC), same benchmark code, 21 trials per point, median.",
};

type Row = { label: string; value: number; hi?: boolean };

/** Horizontal bars. Every bar has its label and value in text, so colour is never the only cue. */
function Bars({
  rows,
  fmt,
  scale,
  title,
}: {
  rows: Row[];
  fmt: (v: number) => string;
  scale: "lin" | "log";
  title: string;
}) {
  const vals = rows.map((r) => r.value);
  const max = Math.max(...vals);
  const min = Math.min(...vals);
  const lo = Math.pow(10, Math.floor(Math.log10(min)) - 0.5);
  const w = (v: number) =>
    scale === "lin"
      ? Math.max(1.5, (v / max) * 100)
      : Math.max(1.5, ((Math.log10(v) - Math.log10(lo)) / (Math.log10(max) - Math.log10(lo))) * 100);
  return (
    <div
      role="img"
      aria-label={`${title}. ${rows.map((r) => `${r.label}: ${fmt(r.value)}`).join(". ")}.${scale === "log" ? " Log scale." : ""}`}
      className="flex flex-col gap-2.5"
    >
      {rows.map((r) => (
        <div key={r.label}>
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <span className={cn(r.hi ? "font-semibold" : "text-muted-foreground")}>{r.label}</span>
            <span className="shrink-0 whitespace-nowrap font-mono text-xs font-semibold">{fmt(r.value)}</span>
          </div>
          <div className="mt-1 h-3 rounded-full bg-muted" aria-hidden>
            <div
              className={cn("h-3 rounded-full", r.hi ? "bg-brand" : "bg-muted-foreground/50")}
              style={{ width: `${w(r.value)}%` }}
            />
          </div>
        </div>
      ))}
      {scale === "log" ? (
        <p className="text-[11px] text-muted-foreground">Log scale: each step in bar length is a multiple, not an addition.</p>
      ) : null}
    </div>
  );
}

function DeviceToggle({ dev, setDev }: { dev: Dev; setDev: (d: Dev) => void }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Device">
      {(["pi", "desktop"] as const).map((d) => (
        <button
          key={d}
          type="button"
          aria-pressed={dev === d}
          onClick={() => setDev(d)}
          className={cn(chip44, "px-4", dev === d ? chipOn : chipOff)}
        >
          {d === "pi" ? "Raspberry Pi" : "Desktop"}
        </button>
      ))}
    </div>
  );
}

function Prelim({ dev, extra }: { dev: Dev; extra?: string }) {
  return (
    <p className={amberBox}>
      <strong>Preliminary.</strong> {DEV_NOTE[dev]} {extra}
    </p>
  );
}

function TableFallback({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <details className="rounded-lg border bg-background text-sm">
      <summary className="min-h-11 cursor-pointer px-3 py-3 font-medium focus-visible:outline-2 focus-visible:outline-brand">
        Show as a table
      </summary>
      <div className="overflow-x-auto px-3 pb-3">
        <table className="w-full text-left text-xs">
          <thead>
            <tr>
              {head.map((h) => (
                <th key={h} scope="col" className="py-1 pr-3 font-medium text-muted-foreground">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r[0]} className="border-t">
                {r.map((c, i) =>
                  i === 0 ? (
                    <th key={i} scope="row" className="py-1 pr-3 font-normal">
                      {c}
                    </th>
                  ) : (
                    <td key={i} className="py-1 pr-3 font-mono">
                      {c}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

/* ---------- (a) authentication latency ---------- */

const AUTH_ROWS: Array<[keyof typeof DATA.pi.auth, string, boolean?]> = [
  ["ev_csp_request_auth", "EV-CSP request check"],
  ["csp_ticket_construction", "CSP builds a ticket"],
  ["rsu_ticket_verification", "RSU verifies a ticket"],
  ["ev_rsu_mutual_auth", "EV-RSU mutual authentication", true],
  ["rsu_pad_provisioning", "RSU provisions a pad"],
  ["ev_pad_mutual_auth", "EV-pad mutual authentication", true],
  ["ecc_p256_scalar_reference", "Reference: one ECC P-256 scalar multiplication"],
];

function AuthLatency({ dev }: { dev: Dev }) {
  const rows: Row[] = AUTH_ROWS.map(([k, label, hi]) => ({ label, value: DATA[dev].auth[k], hi }));
  return (
    <Card className="flex flex-col gap-4">
      <div>
        <h3 className="font-semibold">How long each step takes</h3>
        <p className="text-sm text-muted-foreground">
          Median time for one run of each step. The ECC row is a yardstick: one public-key operation of the kind the
          HMAC checks avoid.
        </p>
      </div>
      <Bars rows={rows} fmt={fmtMs} scale="lin" title="Authentication latency, median" />
      <Prelim dev={dev} extra="These are computation times only." />
      <TableFallback
        head={["Step", "Median"]}
        rows={rows.map((r) => [r.label, fmtMs(r.value)])}
      />
    </Card>
  );
}

/* ---------- (b) key generation ---------- */

const KEYGEN: Array<[keyof typeof DATA.pi.keygen, string, boolean?]> = [
  ["hash_chain", "Hash chain"],
  ["chebyshev_naive", "Chebyshev, naive"],
  ["chebyshev_matrix", "Chebyshev, matrix"],
  ["chebyshev_single_pass_schedule", "Chebyshev, single pass"],
  ["dwc_hkdf_ticket", "DWC-HKDF-Ticket (pure HKDF baseline)"],
  ["dwc_fastauth_chebyshev_hkdf", "DWC-FastAuth (Chebyshev + HKDF)", true],
];

function KeyGen({ dev }: { dev: Dev }) {
  const [ci, setCi] = useState(3);
  const n = DATA.counts[ci];
  const rows: Row[] = KEYGEN.map(([k, label, hi]) => ({ label, value: DATA[dev].keygen[k][ci], hi }));
  return (
    <Card className="flex flex-col gap-4">
      <div>
        <h3 className="font-semibold">Making keys for a route</h3>
        <p className="text-sm text-muted-foreground">
          Time to produce {n.toLocaleString("en-US")} keys. Pick a size. The naive method grows fast. Hash chaining
          and the single pass are quickest. The full DWC-FastAuth schedule costs more than a bare hash chain because
          it also runs HKDF for every key.
        </p>
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Number of keys">
        {DATA.counts.map((c, i) => (
          <button
            key={c}
            type="button"
            aria-pressed={ci === i}
            onClick={() => setCi(i)}
            className={cn(chip44, "px-4 font-mono", ci === i ? chipOn : chipOff)}
          >
            {c.toLocaleString("en-US")} keys
          </button>
        ))}
      </div>
      <Bars rows={rows} fmt={fmtMs} scale="log" title={`Time to generate ${n} keys, median`} />
      <Prelim dev={dev} />
      <TableFallback
        head={["Method", `${n} keys`]}
        rows={rows.map((r) => [r.label, fmtMs(r.value)])}
      />
    </Card>
  );
}

/* ---------- (c) random access ---------- */

const ACCESS: Array<[keyof typeof DATA.pi.access, string, boolean?]> = [
  ["hash_chain_sequential", "Hash chain (walk from the start)"],
  ["chebyshev_cold_matrix_o_log_i", "Chebyshev, cold (matrix power)", true],
  ["chebyshev_warm_precomputed_o_1", "Chebyshev, warm (precomputed lookup)", true],
  ["pure_hkdf_direct", "Pure HKDF, direct"],
];

function RandomAccess({ dev }: { dev: Dev }) {
  const [ii, setIi] = useState(3);
  const idx = DATA.counts[ii];
  const rows: Row[] = ACCESS.map(([k, label, hi]) => ({ label, value: DATA[dev].access[k][ii], hi }));
  return (
    <Card className="flex flex-col gap-4">
      <div>
        <h3 className="font-semibold">Joining mid-lane</h3>
        <p className="text-sm text-muted-foreground">
          A car that enters at key index {idx.toLocaleString("en-US")} needs that key now. A hash chain must walk
          every step to get there. The other methods jump straight to it.
        </p>
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Key index">
        {DATA.counts.map((c, i) => (
          <button
            key={c}
            type="button"
            aria-pressed={ii === i}
            onClick={() => setIi(i)}
            className={cn(chip44, "px-4 font-mono", ii === i ? chipOn : chipOff)}
          >
            index {c.toLocaleString("en-US")}
          </button>
        ))}
      </div>
      <Bars rows={rows} fmt={fmtMs} scale="log" title={`Time to reach key index ${idx}, median`} />
      <p className="text-xs text-muted-foreground">
        Warm means the schedule values were computed ahead of time. That setup cost is not in the warm bar.
      </p>
      <Prelim dev={dev} />
      <TableFallback head={["Method", `Index ${idx}`]} rows={rows.map((r) => [r.label, fmtMs(r.value)])} />
    </Card>
  );
}

/* ---------- (d) bytes ---------- */

const WINS = [16, 32, 64, 128, 1600];

function Bytes() {
  const [wi, setWi] = useState(2);
  const std = DATA.windows.standard[wi];
  const cmp = DATA.windows.compact_v2[wi];
  const rows: Row[] = [
    { label: "Standard ticket", value: std.ev_context_bytes },
    { label: "Compact ticket v2", value: cmp.ev_context_bytes, hi: true },
  ];
  const full: Row[] = [
    { label: "Standard tickets, 1,600 RSUs", value: DATA.mem.ev_context_bytes_for_1600 },
    { label: "Pure HKDF baseline, 1,600 RSUs", value: DATA.mem.hkdf_baseline_state_bytes_for_1600 },
    { label: "Compact tickets, 1,600 RSUs", value: DATA.mem.compact_ev_context_bytes_for_1600, hi: true },
    { label: "Pre-distribution table, 1,600 RSUs", value: DATA.mem.pre_distribution_baseline_storage_bytes_for_1600 },
  ];
  const tiles = [
    { v: `${DATA.comm.rsu_ticket_bytes} B to ${DATA.comm.compact_rsu_ticket_bytes} B`, l: "ticket, standard to compact" },
    {
      v: `${DATA.comm.ev_rsu_auth_messages_bytes} B to ${DATA.comm.compact_ev_rsu_auth_messages_bytes} B`,
      l: "EV-RSU online messages",
    },
    { v: `${DATA.comm.ev_pad_auth_messages_bytes} B`, l: "EV-pad online messages" },
    { v: `${DATA.comm.chebyshev_seed_material_bytes} B`, l: "Chebyshev seed material only" },
  ];
  return (
    <Card className="flex flex-col gap-4">
      <div>
        <h3 className="font-semibold">Bytes on the wire and in the car</h3>
        <p className="text-sm text-muted-foreground">
          The car stores one ticket per RSU it may visit. Storing only the next few RSUs (a sliding window) keeps
          that small. Byte counts do not depend on the device.
        </p>
      </div>
      <ul className="grid grid-cols-2 gap-2">
        {tiles.map((t) => (
          <li key={t.l} className="rounded-lg border bg-background p-3">
            <p className="font-mono text-sm font-semibold text-brand sm:text-lg">{t.v}</p>
            <p className="mt-1 text-xs leading-snug text-muted-foreground">{t.l}</p>
          </li>
        ))}
      </ul>
      <p className="text-xs text-muted-foreground">
        The 48 B figure is the seed material alone. It is not the cost of the whole protocol. Tickets are extra and
        grow with the number of RSUs.
      </p>

      <div>
        <p className="mb-2 text-sm font-medium">Car storage for a window of RSUs</p>
        <div className="mb-3 flex flex-wrap gap-2" role="group" aria-label="Window size in RSUs">
          {WINS.map((c, i) => (
            <button
              key={c}
              type="button"
              aria-pressed={wi === i}
              onClick={() => setWi(i)}
              className={cn(chip44, "px-4 font-mono", wi === i ? chipOn : chipOff)}
            >
              {c === 1600 ? "all 1,600" : `${c} RSUs`}
            </button>
          ))}
        </div>
        <Bars rows={rows} fmt={fmtB} scale="lin" title={`EV context for a window of ${WINS[wi]} RSUs`} />
      </div>

      <div>
        <p className="mb-2 text-sm font-medium">The whole 1,600-RSU route, against other designs</p>
        <Bars rows={full} fmt={fmtB} scale="lin" title="State for 1,600 RSUs" />
        <p className="mt-2 text-xs text-muted-foreground">
          A pre-distribution table is smaller than compact tickets here. The master plan lists storage and setup
          cost as its price. The hash chain keeps only {DATA.mem.hash_chain_state_bytes} B of state, but it cannot jump.
        </p>
      </div>

      <p className={amberBox}>
        <strong>Preliminary.</strong> Byte counts printed by the benchmark in desktop_results.json. The Pi file prints
        the same counts. They describe this implementation&apos;s encoding.
      </p>
      <TableFallback
        head={["Window", "Standard (EV context)", "Compact v2 (EV context)"]}
        rows={WINS.map((c, i) => [
          c === 1600 ? "all 1,600 RSUs" : `${c} RSUs`,
          fmtB(DATA.windows.standard[i].ev_context_bytes),
          fmtB(DATA.windows.compact_v2[i].ev_context_bytes),
        ])}
      />
    </Card>
  );
}

/* ---------- (e) Pi scaling sweep ---------- */

const S = DATA.sweep;
const W = 340;
const H = 230;
const L = 44;
const R = 78;
const T = 12;
const B = 188;
const X0 = Math.log2(S[0].n);
const X1 = Math.log2(S[S.length - 1].n);
const Y0 = Math.log10(5e-5);
const Y1 = Math.log10(10);
const px = (n: number) => L + ((Math.log2(n) - X0) / (X1 - X0)) * (W - L - R);
const py = (s: number) => B - ((Math.log10(s) - Y0) / (Y1 - Y0)) * (B - T);
const YT: Array<[number, string]> = [
  [1e-4, "0.1 ms"],
  [1e-3, "1 ms"],
  [1e-2, "10 ms"],
  [1e-1, "0.1 s"],
  [1, "1 s"],
];
const XT = [16, 1024, 65536, 524288];

const LINES = [
  { k: "hash", name: "hash chain", dash: undefined, cls: "stroke-foreground", fill: "fill-foreground" },
  { k: "cold", name: "cold matrix", dash: "6 3", cls: "stroke-brand", fill: "fill-brand" },
  { k: "warm", name: "warm lookup", dash: "1.5 3", cls: "stroke-muted-foreground", fill: "fill-muted-foreground" },
] as const;

function Sweep() {
  const last = S[S.length - 1];
  return (
    <Card className="flex flex-col gap-4">
      <div>
        <h3 className="font-semibold">Pushing the Pi until it takes seconds</h3>
        <p className="text-sm text-muted-foreground">
          A separate sweep on the Pi doubled the key index from 16 up to 524,288. The hash chain climbs in a straight
          line. The jump-ahead methods stay flat.
        </p>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`Line chart on log axes. Time to reach a key index on the Raspberry Pi, for indexes 16 to 524,288. The hash chain rises from ${fmtMs(S[0].hash * 1000)} to ${fmtMs(last.hash * 1000)}. Cold matrix access stays near ${fmtMs(last.cold * 1000)}. Warm lookup stays near ${fmtMs(last.warm * 1000)}.`}
        className="w-full"
      >
        {YT.map(([v, t]) => (
          <g key={t}>
            <line x1={L} x2={W - R} y1={py(v)} y2={py(v)} className="stroke-border" />
            <text x={L - 4} y={py(v) + 3} textAnchor="end" className="fill-muted-foreground font-mono text-[9px]">
              {t}
            </text>
          </g>
        ))}
        {XT.map((n) => (
          <text key={n} x={px(n)} y={B + 14} textAnchor="middle" className="fill-muted-foreground font-mono text-[9px]">
            {n.toLocaleString("en-US")}
          </text>
        ))}
        <text x={(L + W - R) / 2} y={B + 28} textAnchor="middle" className="fill-muted-foreground text-[10px]">
          key index (log scale)
        </text>
        {LINES.map((ln) => (
          <g key={ln.k}>
            <polyline
              fill="none"
              strokeWidth="2"
              strokeDasharray={ln.dash}
              className={ln.cls}
              points={S.map((p) => `${px(p.n).toFixed(1)},${py(p[ln.k]).toFixed(1)}`).join(" ")}
            />
            <circle cx={px(last.n)} cy={py(last[ln.k])} r="3" className={ln.fill} />
          </g>
        ))}
        <text x={px(last.n) + 6} y={py(last.hash) + 3} className="fill-foreground text-[10px] font-semibold">
          hash chain
        </text>
        <text x={px(last.n) + 6} y={py(last.cold) - 3} className="fill-brand text-[10px] font-semibold">
          cold matrix
        </text>
        <text x={px(last.n) + 6} y={py(last.warm) + 10} className="fill-muted-foreground text-[10px] font-semibold">
          warm lookup
        </text>
      </svg>
      <p className="text-xs text-muted-foreground">
        At index 524,288 the hash chain took {fmtMs(last.hash * 1000)}. Cold matrix access took{" "}
        {fmtMs(last.cold * 1000)} and warm lookup {fmtMs(last.warm * 1000)}. Direct HKDF took{" "}
        {fmtMs(last.hkdf * 1000)}, about the same as the warm lookup, so it is not drawn.
      </p>
      <ul className="grid grid-cols-2 gap-2">
        {[
          { v: "1.092 ms", l: "average EV-RSU authentication over 16,384 runs" },
          { v: "2.615 ms", l: "average full trial (5 stages) over 4,096 trials" },
          { v: "13.850 s", l: "to derive 131,072 keys (9,463.9 keys/s)" },
          { v: "58 of 58", l: "measured points passed, no stderr errors" },
        ].map((t) => (
          <li key={t.l} className="rounded-lg border bg-background p-3">
            <p className="font-mono text-sm font-semibold text-brand sm:text-lg">{t.v}</p>
            <p className="mt-1 text-xs leading-snug text-muted-foreground">{t.l}</p>
          </li>
        ))}
      </ul>
      <p className={amberBox}>
        <strong>Preliminary.</strong> Raspberry Pi scalability sweep of 2026-06-25, run folder 20260625_160200, and its
        report DWC_FastAuth_scalability_report.txt. One sweep per input, no repeats, so there are no error bars. The
        Pi could not read its temperature or throttling state. The driver is single-threaded. Each input ran in its
        own process, so small inputs include start-up noise. These are not network or multi-vehicle tests.
      </p>
      <TableFallback
        head={["Index", "Hash chain", "Cold matrix", "Warm lookup"]}
        rows={S.map((p) => [
          p.n.toLocaleString("en-US"),
          fmtMs(p.hash * 1000),
          fmtMs(p.cold * 1000),
          fmtMs(p.warm * 1000),
        ])}
      />
    </Card>
  );
}

export function Results() {
  const [dev, setDev] = useState<Dev>("pi");
  return (
    <Section
      id="results"
      kicker="Measurements"
      title="What the benchmarks show so far"
      intro="One C++ benchmark ran on a desktop and on a Raspberry Pi. Pick a device. Every number here is preliminary, from one set of runs."
    >
      <div className="flex flex-wrap items-center gap-3">
        <DeviceToggle dev={dev} setDev={setDev} />
        <Tag className="border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300">Preliminary</Tag>
      </div>
      <AuthLatency dev={dev} />
      <KeyGen dev={dev} />
      <RandomAccess dev={dev} />
      <Bytes />
      <Sweep />
      <p className="text-xs text-muted-foreground">
        The older summary_tables.md in the package comes from a different run (2026-06-14, on a Mac) and its numbers
        differ. This page uses the two JSON result files. Ratios and ordering are more reliable than exact times.
      </p>
    </Section>
  );
}
