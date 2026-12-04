"use client";

import { cn } from "@/lib/utils";
import { ArrowLeftIcon, ArrowRightIcon, RotateCcwIcon } from "lucide-react";
import { useState } from "react";
import { Card, Section, btn44, chip44, chipOff, chipOn } from "./shared";

const PARTIES = [
  { id: "csp", name: "CSP", x: 40, note: "charging service provider" },
  { id: "ev", name: "EV", x: 125, note: "the car" },
  { id: "rsu", name: "RSU", x: 215, note: "roadside unit" },
  { id: "pad", name: "Pad", x: 300, note: "pad in the road" },
] as const;

type Step = {
  from: 0 | 1 | 2 | 3;
  to: 0 | 1 | 2 | 3;
  phase: string;
  title: string;
  carries: string[];
  why: string;
  checks?: string[];
};

const STEPS: Step[] = [
  {
    from: 1,
    to: 0,
    phase: "Before the lane (slow)",
    title: "The car asks for a route",
    carries: ["PID_0 (pseudonym)", "station ID", "lane ID", "nonce_E", "requested range", "tag_0 (HMAC)"],
    why: "The car proves it is a known customer. The tag covers every field, so nobody can change the request on the way.",
  },
  {
    from: 0,
    to: 1,
    phase: "Before the lane (slow)",
    title: "The CSP sends session material and tickets",
    carries: [
      "session ID, epoch, lane, index range",
      "session secret",
      "Chebyshev values s, R_V, p",
      "one short-lived ticket per RSU",
    ],
    why: "The expensive work happens here, before the car enters the lane. The reply is AEAD protected. The car stores the tickets for the route.",
  },
  {
    from: 1,
    to: 2,
    phase: "At the RSU",
    title: "The car shows a ticket to the RSU",
    carries: ["ticket for this RSU", "PID_RSU (pseudonym)", "nonce_E", "tag_E,RSU (HMAC)"],
    why: "The RSU never talks to the CSP here. The ticket carries what the RSU needs, so the check is local.",
  },
  {
    from: 2,
    to: 1,
    phase: "At the RSU",
    title: "The RSU checks the ticket and answers",
    carries: ["nonce_R", "tag_R,RSU (HMAC)"],
    why: "The reply proves the RSU holds the same RSU key. That makes the authentication mutual.",
    checks: [
      "ticket decrypts and its tag is valid (AEAD)",
      "RSU ID and epoch match",
      "ticket is inside its validity window",
      "RSU index is inside the allowed index range",
      "pseudonym matches",
      "ticket and nonce were not seen before (replay cache)",
    ],
  },
  {
    from: 2,
    to: 3,
    phase: "Local setup",
    title: "The RSU gives each pad a short-lived key",
    carries: ["K_PAD for one pad and one time slot", "session ID, epoch, time slot", "policy and expiry"],
    why: "Sent over a protected local channel. The pad gets no session secret, no Chebyshev seed and no ticket.",
  },
  {
    from: 3,
    to: 1,
    phase: "At the pad (fast)",
    title: "The pad sends a challenge",
    carries: ["RSU ID", "pad ID", "epoch", "time slot", "nonce_P"],
    why: "A fresh nonce from the pad stops an old answer from being replayed.",
  },
  {
    from: 1,
    to: 3,
    phase: "At the pad (fast)",
    title: "The car answers with its tag",
    carries: ["PID_PAD (pseudonym)", "nonce_E", "tag_E,PAD (HMAC)"],
    why: "The car derives K_PAD itself from the key schedule, so it needs no message to get it. The tag binds RSU, pad, epoch, time slot and both nonces.",
  },
  {
    from: 3,
    to: 1,
    phase: "At the pad (fast)",
    title: "The pad confirms",
    carries: ["tag_P,PAD (HMAC over the car's tag and both nonces)"],
    why: "Now both sides have proved they hold the pad key. One HMAC each way, so the check is cheap.",
  },
];

const ROW = 34;
const TOP = 52;

function Diagram({ i }: { i: number }) {
  const H = TOP + STEPS.length * ROW + 6;
  const cur = STEPS[i];
  return (
    <svg
      viewBox={`0 0 340 ${H}`}
      role="img"
      aria-label={`Message diagram. Step ${i + 1} of ${STEPS.length}: ${PARTIES[cur.from].name} sends to ${PARTIES[cur.to].name}. ${cur.title}.`}
      className="w-full"
    >
      <defs>
        <marker id="dwc-ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L8 4 L0 8 z" className="fill-brand" />
        </marker>
        <marker id="dwc-ah-dim" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L8 4 L0 8 z" className="fill-muted-foreground/50" />
        </marker>
      </defs>
      {PARTIES.map((p) => (
        <g key={p.id}>
          <rect x={p.x - 28} y="4" width="56" height="26" rx="6" className="fill-card stroke-border" />
          <text x={p.x} y="21" textAnchor="middle" className="fill-foreground text-[12px] font-semibold">
            {p.name}
          </text>
          <line x1={p.x} x2={p.x} y1="32" y2={H - 4} className="stroke-border" strokeDasharray="3 4" />
        </g>
      ))}
      {STEPS.map((s, k) => {
        const y = TOP + k * ROW;
        const x1 = PARTIES[s.from].x;
        const x2 = PARTIES[s.to].x;
        const on = k === i;
        const dir = x2 > x1 ? -1 : 1;
        return (
          <g key={k} opacity={k > i ? 0.45 : 1}>
            <line
              x1={x1}
              x2={x2 + dir * 2}
              y1={y}
              y2={y}
              strokeWidth={on ? 2.5 : 1.5}
              className={on ? "stroke-brand" : "stroke-muted-foreground/50"}
              markerEnd={on ? "url(#dwc-ah)" : "url(#dwc-ah-dim)"}
            />
            <text
              x={(x1 + x2) / 2}
              y={y - 6}
              textAnchor="middle"
              className={cn("font-mono text-[10px]", on ? "fill-brand font-semibold" : "fill-muted-foreground")}
            >
              {k + 1}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function Flow() {
  const [i, setI] = useState(0);
  const s = STEPS[i];
  return (
    <Card className="flex flex-col gap-4">
      <div>
        <h3 className="font-semibold">Step through the messages</h3>
        <p className="text-sm text-muted-foreground">
          Four parties, eight messages. Tap Next to move along. Tap a number to jump.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
        {PARTIES.map((p) => (
          <span key={p.id}>
            <span className="font-semibold text-foreground">{p.name}</span>: {p.note}
          </span>
        ))}
      </div>

      <Diagram i={i} />

      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Choose a step">
        {STEPS.map((_, k) => (
          <button
            key={k}
            type="button"
            aria-pressed={i === k}
            aria-label={`Step ${k + 1}`}
            onClick={() => setI(k)}
            className={cn(chip44, "w-11 px-0 text-center font-mono", i === k ? chipOn : chipOff)}
          >
            {k + 1}
          </button>
        ))}
      </div>

      <div aria-live="polite" className="rounded-lg border bg-muted/40 p-4 text-sm">
        <p className="font-mono text-xs uppercase tracking-wider text-brand">{s.phase}</p>
        <p className="mt-1 font-semibold">
          {i + 1}. {PARTIES[s.from].name} to {PARTIES[s.to].name}: {s.title}
        </p>
        <p className="mt-3 text-xs font-medium text-muted-foreground">The message carries</p>
        <ul className="mt-1 flex flex-wrap gap-1.5">
          {s.carries.map((c) => (
            <li key={c} className="rounded-md border bg-background px-2 py-1 font-mono text-[11px]">
              {c}
            </li>
          ))}
        </ul>
        <p className="mt-3 leading-relaxed text-muted-foreground">{s.why}</p>
        {s.checks ? (
          <div className="mt-3">
            <p className="text-xs font-medium text-muted-foreground">The RSU checks</p>
            <ul className="mt-1 list-disc pl-5 leading-relaxed">
              {s.checks.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>

      <div className="flex flex-wrap gap-2">
        <button type="button" className={btn44} disabled={i === 0} onClick={() => setI((v) => Math.max(0, v - 1))}>
          <ArrowLeftIcon className="size-4" aria-hidden />
          Back
        </button>
        <button
          type="button"
          className={btn44}
          disabled={i === STEPS.length - 1}
          onClick={() => setI((v) => Math.min(STEPS.length - 1, v + 1))}
        >
          Next
          <ArrowRightIcon className="size-4" aria-hidden />
        </button>
        <button type="button" className={btn44} onClick={() => setI(0)}>
          <RotateCcwIcon className="size-4" aria-hidden />
          Reset
        </button>
      </div>
      <p className="text-xs text-muted-foreground">
        Message contents are from the DWC-FastAuth master plan in the research package. Every online tag is an
        HMAC-SHA256 over the role, the identifiers, the epoch, the time slot and the nonces. The role labels stop a
        reply from being turned back into a request.
      </p>
    </Card>
  );
}

/* ---------- ticket anatomy ---------- */

const SEGS = [
  { id: "iv", name: "AEAD nonce", b: 12, enc: false, d: "The 12-byte nonce of AES-256-GCM. It travels in the clear." },
  {
    id: "hdr",
    name: "Header fields",
    b: 13,
    enc: true,
    d: "Profile version (1 B), reserved flags (1 B), RSU index (2 B), valid-from (2 B), valid-to (2 B), index start (2 B), index end (2 B) and policy code (1 B). The index range and validity window are what the RSU checks.",
  },
  {
    id: "pid",
    name: "PID_RSU",
    b: 12,
    enc: true,
    d: "The rotating RSU pseudonym, 96 bits. It stands in for a fixed identifier.",
  },
  {
    id: "key",
    name: "K_RSU",
    b: 32,
    enc: true,
    d: "The RSU key, 32 bytes. This is the only key material the RSU gets. It is not the session secret.",
  },
  { id: "tn", name: "Ticket nonce", b: 16, enc: true, d: "A random 16-byte value. The RSU remembers it, so a ticket cannot be used twice." },
  {
    id: "bill",
    name: "Billing commitment",
    b: 16,
    enc: true,
    d: "A 128-bit truncated HMAC that commits to the billing context without revealing it.",
  },
  { id: "tag", name: "AEAD tag", b: 16, enc: false, d: "The 16-byte GCM authentication tag. If any bit of the ticket changes, the check fails." },
] as const;

function Ticket() {
  const [sel, setSel] = useState<string>("key");
  const cur = SEGS.find((s) => s.id === sel)!;
  const total = SEGS.reduce((a, s) => a + s.b, 0);
  return (
    <Card className="flex flex-col gap-4">
      <div>
        <h3 className="font-semibold">Inside the {total} B compact ticket</h3>
        <p className="text-sm text-muted-foreground">
          The ticket is one AES-256-GCM box: 12 B nonce, 89 B encrypted body and 16 B tag. Tap a part.
        </p>
      </div>
      <div
        role="img"
        aria-label={`A ${total} byte ticket made of: ${SEGS.map((s) => `${s.name} ${s.b} bytes`).join(", ")}.`}
        className="flex h-14 w-full gap-0.5"
      >
        {SEGS.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={sel === s.id}
            aria-label={`${s.name}, ${s.b} bytes`}
            onClick={() => setSel(s.id)}
            style={{ flexGrow: s.b, flexBasis: 0, minWidth: 22 }}
            className={cn(
              "rounded-md border font-mono text-[10px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
              sel === s.id ? "border-brand bg-brand/20" : s.enc ? "bg-muted hover:bg-muted/70" : "border-dashed bg-card hover:bg-muted",
            )}
          >
            {s.b}
          </button>
        ))}
      </div>
      <p className="text-xs text-muted-foreground">
        Solid boxes are encrypted. Dashed boxes are sent in the clear. Widths follow byte counts. Numbers are bytes.
      </p>
      <div aria-live="polite" className="rounded-lg border bg-muted/40 p-4 text-sm">
        <p className="font-semibold">
          {cur.name} <span className="font-mono text-muted-foreground">({cur.b} B, {cur.enc ? "encrypted" : "clear"})</span>
        </p>
        <p className="mt-1 leading-relaxed text-muted-foreground">{cur.d}</p>
      </div>
      <p className="text-xs text-muted-foreground">
        Layout from the compact ticket v2 code in dwc_fastauth_benchmark.cpp (89 B body plus 12 B nonce plus 16 B tag
        is 117 B, the same figure the result files report). It is an implementation encoding, not a figure from a
        paper. The RSU also binds station, lane, RSU, epoch and index range as associated data, which is not sent.
      </p>
    </Card>
  );
}

export function Protocol() {
  return (
    <Section
      id="protocol"
      kicker="The protocol"
      title="Slow checks first, fast checks on the road"
      intro="DWC-FastAuth splits the work in two. The slow part happens before the car enters the lane. The fast part, at each RSU and pad, is a few HMAC checks."
    >
      <Flow />
      <Ticket />
    </Section>
  );
}
