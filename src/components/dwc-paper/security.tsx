"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";
import { Card, Section, amberBox, chip44, chipOff, chipOn } from "./shared";

type Group = "sanity" | "ticket" | "agree" | "secret";

const GROUPS: Array<{ id: Group | "all"; name: string }> = [
  { id: "all", name: "All 15" },
  { id: "sanity", name: "Sanity" },
  { id: "ticket", name: "Tickets" },
  { id: "agree", name: "Agreement" },
  { id: "secret", name: "Secrecy" },
];

const LEMMAS: Array<{ id: string; g: Group; plain: string; steps: number }> = [
  {
    id: "exists_honest_full_run",
    g: "sanity",
    steps: 30,
    plain: "An honest run exists in which the RSU accepts the car, the car accepts the RSU and the pad accepts the car. This shows the model is not empty or stuck.",
  },
  {
    id: "rsu_ticket_origin_authenticity",
    g: "ticket",
    steps: 6,
    plain: "If an RSU accepts a ticket, the CSP issued that ticket earlier.",
  },
  {
    id: "rsu_ticket_context_binding",
    g: "ticket",
    steps: 6,
    plain: "An accepted ticket carries exactly the fields the CSP issued: RSU, index, epoch, key, index range and nonce.",
  },
  {
    id: "rsu_ticket_single_use_if_cache_enabled",
    g: "ticket",
    steps: 20,
    plain: "If the RSU keeps its replay cache, the same ticket is accepted at most once. Real RSUs must keep that state.",
  },
  {
    id: "rsu_authenticates_ev_injective",
    g: "agree",
    steps: 42,
    plain: "If an RSU accepts a car, the car started that exact run earlier. The exception is a run where the attacker had already been given the RSU key.",
  },
  {
    id: "ev_authenticates_rsu_injective",
    g: "agree",
    steps: 14,
    plain: "If a car accepts an RSU, that RSU accepted the same run earlier, unless the RSU key was revealed first.",
  },
  {
    id: "ev_rsu_nonce_injective_under_cache",
    g: "agree",
    steps: 2,
    plain: "With the replay cache, one car nonce leads to one RSU acceptance only.",
  },
  {
    id: "pad_authenticates_ev_injective",
    g: "agree",
    steps: 271,
    plain: "If a pad accepts a car, the car started that run, unless that pad key or its RSU key was revealed first.",
  },
  {
    id: "ev_authenticates_pad_injective",
    g: "agree",
    steps: 43,
    plain: "If a car accepts a pad, that pad accepted the same run, unless that pad key or its RSU key was revealed first.",
  },
  {
    id: "pad_context_binding",
    g: "agree",
    steps: 4,
    plain: "A pad accepts a key only if its RSU provisioned that key for that pad, epoch and time slot.",
  },
  {
    id: "session_root_secret",
    g: "secret",
    steps: 2,
    plain: "The attacker never learns the session root key.",
  },
  {
    id: "rsu_key_secret_without_rsu_reveal",
    g: "secret",
    steps: 8,
    plain: "An RSU key stays secret unless that RSU key is revealed.",
  },
  {
    id: "pad_key_secret_without_pad_or_rsu_reveal",
    g: "secret",
    steps: 12,
    plain: "A pad key stays secret unless that pad key or its RSU key is revealed.",
  },
  {
    id: "one_pad_key_leak_does_not_reveal_other_pad_key",
    g: "secret",
    steps: 12,
    plain: "Revealing one pad key does not reveal other pad keys, RSU keys or the session root.",
  },
  {
    id: "one_rsu_key_leak_does_not_reveal_other_rsu_key",
    g: "secret",
    steps: 8,
    plain: "Revealing one RSU key exposes the pad keys under that RSU and epoch. It does not expose the session root, the Chebyshev seed, other RSUs or other epochs.",
  },
];

const ATTACKS: Array<[string, string]> = [
  ["replayed_ev_rsu_nonce_rejects", "Replay an old EV-RSU nonce"],
  ["replayed_ev_pad_tag_rejects", "Replay an old EV-pad tag"],
  ["reused_ticket_rejects", "Use a standard ticket twice"],
  ["compact_reused_ticket_rejects", "Use a compact ticket twice"],
  ["ev_rsu_reused_ticket_rejects", "Reuse a ticket in the full EV-RSU exchange"],
  ["expired_ticket_rejects", "Present an expired ticket"],
  ["compact_expired_ticket_rejects", "Present an expired compact ticket"],
  ["modified_ticket_ciphertext_rejects", "Flip a bit in the ticket"],
  ["compact_modified_ciphertext_rejects", "Flip a bit in a compact ticket"],
  ["modified_ticket_aad_rejects", "Change the ticket's associated data"],
  ["compact_modified_aad_rejects", "Change a compact ticket's associated data"],
  ["wrong_rsu_ticket_key_rejects", "Open a ticket with the wrong RSU key"],
  ["compact_wrong_rsu_ticket_key_rejects", "Open a compact ticket with the wrong RSU key"],
  ["ticket_index_range_rejects", "Ticket outside its index range"],
  ["compact_ticket_index_range_rejects", "Compact ticket outside its index range"],
  ["wrong_rsu_id_rejects", "Ticket shown to the wrong RSU"],
  ["wrong_pid_rsu_rejects", "Wrong RSU pseudonym"],
  ["wrong_rsu_id_pad_rejects", "Pad exchange with the wrong RSU ID"],
  ["wrong_pad_id_rejects", "Pad exchange with the wrong pad ID"],
  ["wrong_timeslot_rejects", "Pad exchange in the wrong time slot"],
  ["wrong_pad_provisioning_rejects", "Provision the wrong pad"],
  ["wrong_rsu_provisioning_rejects", "Provision from the wrong RSU"],
  ["wrong_epoch_provisioning_rejects", "Provision in the wrong epoch"],
  ["wrong_timeslot_provisioning_rejects", "Provision for the wrong time slot"],
  ["rogue_pad_response_rejects", "A rogue pad answers the car"],
  ["leaked_one_pad_key_cannot_auth_other_pad", "Use a leaked key at a different pad"],
];

function Model() {
  const [g, setG] = useState<Group | "all">("all");
  const list = LEMMAS.filter((l) => g === "all" || l.g === g);
  return (
    <Card className="flex flex-col gap-4">
      <div>
        <h3 className="font-semibold">What the Tamarin model checks</h3>
        <p className="text-sm text-muted-foreground">
          Tamarin is a tool that searches every possible attacker move in a model of the protocol. The log shows 15
          lemmas, all verified. Tap a lemma to read it in plain words.
        </p>
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Lemma group">
        {GROUPS.map((x) => (
          <button
            key={x.id}
            type="button"
            aria-pressed={g === x.id}
            onClick={() => setG(x.id)}
            className={cn(chip44, "px-4", g === x.id ? chipOn : chipOff)}
          >
            {x.name}
          </button>
        ))}
      </div>

      <ul className="flex flex-col gap-2">
        {list.map((l) => (
          <li key={l.id}>
            <details className="rounded-lg border bg-background text-sm">
              <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-3 px-3 py-2 focus-visible:outline-2 focus-visible:outline-brand">
                <span className="break-all font-mono text-xs">{l.id}</span>
                <span className="shrink-0 rounded-full border border-brand/40 bg-brand/10 px-2 py-0.5 font-mono text-[10px] text-brand">
                  verified
                </span>
              </summary>
              <p className="px-3 pb-3 leading-relaxed text-muted-foreground">
                {l.plain} <span className="font-mono text-[11px]">(proof: {l.steps} steps)</span>
              </p>
            </details>
          </li>
        ))}
      </ul>

      <div className={amberBox}>
        <strong>Read this as a model, not a proof of the code.</strong> The model is a symbolic sketch of the
        protocol. HMAC, HKDF, AEAD, pseudonyms and the Chebyshev values are treated as ideal. It does not check the
        C++ code or byte-level parsing. Replay resistance holds only when RSUs and pads keep the replay-cache state the
        model assumes. No one outside the project has reviewed the model.
      </div>

      <div className="rounded-lg border bg-muted/40 p-3 text-sm">
        <p className="font-medium">What the log reports</p>
        <p className="mt-1 leading-relaxed text-muted-foreground">
          Tamarin 1.12.0 with Maude 3.5.1. All well-formedness checks succeeded. 15 lemmas verified, none falsified.
          Processing time 53.31 s. The model has two RSUs and a pad provisioning step.
        </p>
      </div>

      <div>
        <p className="text-sm font-medium">What it does not cover</p>
        <ul className="mt-1 list-disc pl-5 text-sm leading-relaxed text-muted-foreground">
          <li>Computational security of HMAC, HKDF or AES-GCM.</li>
          <li>Hardness of the Chebyshev scheme.</li>
          <li>Full anonymity. Pseudonyms only reduce tracking by identifier.</li>
          <li>Post-quantum security.</li>
          <li>Physical-layer, timing, side-channel and deployment attacks, and a compromised CSP.</li>
        </ul>
      </div>
      <p className="text-xs text-muted-foreground">
        Sources: formal/dwc_fastauth_tamarin.spthy, formal/tamarin_proof.log and formal/proof_summary.md (dated
        2026-06-14).
      </p>
    </Card>
  );
}

function Attacks() {
  const [id, setId] = useState(ATTACKS[0][0]);
  const cur = ATTACKS.find((a) => a[0] === id)!;
  return (
    <Card className="flex flex-col gap-4">
      <div>
        <h3 className="font-semibold">Try an attack against the code</h3>
        <p className="text-sm text-muted-foreground">
          The C++ code has {ATTACKS.length} rejection tests. Pick one to see the result.
        </p>
      </div>
      <label className="flex flex-col gap-1 text-sm">
        <span className="font-medium">Attack</span>
        <select
          value={id}
          onChange={(e) => setId(e.target.value)}
          className="min-h-11 w-full rounded-lg border bg-card px-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          {ATTACKS.map(([k, l]) => (
            <option key={k} value={k}>
              {l}
            </option>
          ))}
        </select>
      </label>
      <div aria-live="polite" className="rounded-lg border border-brand bg-brand/10 p-4 text-sm">
        <p className="font-semibold">Rejected: yes</p>
        <p className="mt-1 text-muted-foreground">
          {cur[1]}. The code refused it in both the desktop run and the Raspberry Pi run.
        </p>
        <p className="mt-2 font-mono text-[11px] text-muted-foreground">test: {cur[0]}</p>
      </div>
      <p className="text-xs text-muted-foreground">
        These are tests of chosen cases. They are not a complete security proof. Both runs passed all 51 test cases
        (desktop_results.json and pi_results.json).
      </p>
    </Card>
  );
}

export function Security() {
  return (
    <Section
      id="security"
      kicker="Security checks"
      title="What was checked, and what that means"
      intro="Two kinds of checks exist so far: a model checked by a tool, and tests run on the code. Neither one is a proof that the scheme is secure."
    >
      <Model />
      <Attacks />
    </Section>
  );
}
