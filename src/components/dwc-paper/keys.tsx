"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";
import { Card, Section, chip44, chipOff, chipOn } from "./shared";

type Party = "CSP" | "EV" | "RSU" | "Pad";

type Node = {
  id: string;
  depth: number;
  name: string;
  short: string;
  formula: string;
  inputs: string[];
  holders: Party[];
  detail: string;
  scope?: string;
};

const NODES: Node[] = [
  {
    id: "secret",
    depth: 0,
    name: "EV session secret",
    short: "Root. Comes from the EV-CSP exchange.",
    formula: "EV_session_secret",
    inputs: ["agreed in the authenticated EV-CSP exchange"],
    holders: ["CSP", "EV"],
    detail: "Everything below is derived from this one value. It is created for one session.",
  },
  {
    id: "prk",
    depth: 1,
    name: "PRK_session",
    short: "HKDF-Extract of the secret.",
    formula: "HKDF-Extract(salt = epoch, station, lane; IKM = session secret)",
    inputs: ["session secret", "epoch", "station ID", "lane ID"],
    holders: ["CSP", "EV"],
    detail: "The pseudorandom key for the session. The RSU and the pads never get it.",
    scope: "In the Tamarin model, the session root stays secret from the attacker.",
  },
  {
    id: "cheb",
    depth: 2,
    name: "Chebyshev value C_i",
    short: "Side input. Indexed scheduling.",
    formula: "C_i = (T_{i+1}(s) + R_V) mod p, as a fixed-width value",
    inputs: ["s", "R_V", "p (256-bit prime)", "index i"],
    holders: ["CSP", "EV"],
    detail:
      "The Chebyshev recurrence gives each RSU index its own value. RSU 1 maps to T_2. A sweep makes all values in one pass. The car can also compute one value directly, which is what lets it join mid-lane. Chebyshev only schedules. It does not authenticate anyone. HMAC and HKDF do that.",
  },
  {
    id: "pidrsu",
    depth: 2,
    name: "PID_RSU_i",
    short: "Rotating RSU pseudonym.",
    formula: "Trunc96(HMAC(PRK_session, label, session, station, epoch, RSU ID))",
    inputs: ["PRK_session", "session ID", "station ID", "epoch", "RSU ID"],
    holders: ["CSP", "EV", "RSU"],
    detail:
      "A 96-bit stand-in for an identifier. It reduces simple tracking by identifier. It does not hide trajectory, timing, cameras or radio fingerprints.",
  },
  {
    id: "krsu",
    depth: 2,
    name: "K_RSU_i",
    short: "One key per RSU.",
    formula: "HKDF-Expand(PRK_session, label RSU/v1, session, station, lane, epoch, RSU ID, i, C_i, 32 B)",
    inputs: ["PRK_session", "C_i", "RSU ID and index", "session, station, lane, epoch"],
    holders: ["CSP", "EV", "RSU"],
    detail: "The CSP puts this key inside the RSU's ticket. The car derives the same key. The label keeps RSU keys apart from every other key.",
    scope:
      "In the Tamarin model, revealing one RSU key exposes the pad keys derivable under that RSU and epoch. It does not expose the session root, the Chebyshev seed, other RSUs or other epochs.",
  },
  {
    id: "kpad",
    depth: 3,
    name: "K_PAD_{i,j,t}",
    short: "One key per pad and time slot.",
    formula: "HKDF-Expand(K_RSU_i, label PAD/v1, session, RSU ID, pad ID, epoch, time slot, 32 B)",
    inputs: ["K_RSU_i", "pad ID", "time slot t", "RSU ID, session, epoch"],
    holders: ["EV", "RSU", "Pad"],
    detail:
      "The RSU hands each pad only its own short-lived key. C_i is not mixed in again, because K_RSU_i already contains it. The car derives the key on its own.",
    scope:
      "In the Tamarin model, revealing one pad key does not reveal other pad keys, RSU keys or the session root.",
  },
  {
    id: "pidpad",
    depth: 3,
    name: "PID_PAD_{i,j,t}",
    short: "Rotating pad pseudonym.",
    formula: "Trunc96(HMAC(K_RSU_i, label, session, RSU ID, pad ID, time slot))",
    inputs: ["K_RSU_i", "pad ID", "time slot"],
    holders: ["EV", "RSU", "Pad"],
    detail: "The pad uses this as a lookup handle, so the RSU ticket is not shown again at the pad.",
  },
];

const PARTIES: Array<Party | "All"> = ["All", "CSP", "EV", "RSU", "Pad"];

export function KeySchedule() {
  const [sel, setSel] = useState("krsu");
  const [who, setWho] = useState<Party | "All">("All");
  const cur = NODES.find((n) => n.id === sel)!;

  return (
    <Section
      id="keys"
      kicker="The key schedule"
      title="One secret, a tree of keys"
      intro="Every key comes from the session secret. Each level adds the context it is for, so a key for one pad is useless at another pad."
    >
      <Card className="flex flex-col gap-4">
        <div>
          <h3 className="font-semibold">Explore the tree</h3>
          <p className="text-sm text-muted-foreground">
            Tap a key to read how it is made. Pick a party to see which keys it holds.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Show keys held by">
          {PARTIES.map((p) => (
            <button
              key={p}
              type="button"
              aria-pressed={who === p}
              onClick={() => setWho(p)}
              className={cn(chip44, "px-4", who === p ? chipOn : chipOff)}
            >
              {p === "All" ? "All parties" : p}
            </button>
          ))}
        </div>

        <ul className="flex flex-col gap-2">
          {NODES.map((n) => {
            const held = who === "All" || n.holders.includes(who);
            return (
              <li key={n.id} style={{ marginLeft: `${n.depth * 14}px` }}>
                <button
                  type="button"
                  aria-pressed={sel === n.id}
                  onClick={() => setSel(n.id)}
                  className={cn(
                    chip44,
                    "w-full",
                    sel === n.id ? chipOn : chipOff,
                    who !== "All" && held ? "border-brand" : "",
                    !held ? "opacity-50" : "",
                  )}
                >
                  <span className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <span className="font-mono text-sm font-semibold text-foreground">{n.name}</span>
                    {who !== "All" ? (
                      <span className="text-xs">{held ? `${who} holds it` : `${who} does not hold it`}</span>
                    ) : null}
                  </span>
                  <span className="block text-xs text-muted-foreground">{n.short}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div aria-live="polite" className="rounded-lg border bg-muted/40 p-4 text-sm">
          <p className="font-semibold">{cur.name}</p>
          <p className="mt-2 break-words font-mono text-xs leading-relaxed">{cur.formula}</p>
          <p className="mt-3 text-xs font-medium text-muted-foreground">Inputs</p>
          <ul className="mt-1 flex flex-wrap gap-1.5">
            {cur.inputs.map((x) => (
              <li key={x} className="rounded-md border bg-background px-2 py-1 text-[11px]">
                {x}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs font-medium text-muted-foreground">Held by</p>
          <p className="font-mono text-xs">{cur.holders.join(", ")}</p>
          <p className="mt-3 leading-relaxed text-muted-foreground">{cur.detail}</p>
          {cur.scope ? (
            <p className="mt-3 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs leading-relaxed">
              <strong>Model result.</strong> {cur.scope} This is a symbolic model, not a proof of the implementation.
            </p>
          ) : null}
        </div>

        <p className="text-xs text-muted-foreground">
          Source: the key schedule in the DWC-FastAuth master plan, matched against the benchmark code. The plan does
          not say which keys the CSP keeps after it issues tickets, so the CSP is listed only where it must know the
          value. The Chebyshev part is kept as scheduling input. The plan does not claim it is more secure than HKDF.
        </p>
      </Card>
    </Section>
  );
}
