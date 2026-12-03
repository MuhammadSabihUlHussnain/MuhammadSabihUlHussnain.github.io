import { Card, Section } from "./shared";

const LIMITS = [
  {
    t: "No paper yet",
    d: "The manuscript is in preparation. The older drafts in the package cover only the Chebyshev idea, not DWC-FastAuth. Nothing here has been peer reviewed.",
  },
  {
    t: "Preliminary numbers",
    d: "Each result comes from one set of runs, with no repeats across machines. Ratios and ordering are more reliable than exact times. The Pi sweep has no error bars.",
  },
  {
    t: "A model, not a proof",
    d: "The Tamarin result is symbolic. It does not cover the implementation, computational security, anonymity, post-quantum security or physical-layer attacks.",
  },
  {
    t: "Tickets are not free",
    d: "Only the Chebyshev seed is constant size, at 48 B. The full context grows with the number of RSUs, which is why a sliding window is used.",
  },
  {
    t: "Replay needs state",
    d: "Single-use tickets and nonces work only if RSUs and pads keep a replay cache.",
  },
  {
    t: "Out of scope",
    d: "A compromised CSP, coil or power-signal spoofing, camera or trajectory tracking, side channels and payment settlement.",
  },
];

export function Limitations() {
  return (
    <Section
      id="limits"
      kicker="Honest edges"
      title="Limits"
      intro="This page does not claim the scheme is new, final or proven secure."
    >
      <ul className="grid gap-3 sm:grid-cols-2">
        {LIMITS.map((l) => (
          <li key={l.t} className="rounded-xl border bg-card p-4">
            <h3 className="font-semibold">{l.t}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{l.d}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Credits() {
  return (
    <Section id="credits" kicker="Credits" title="Who did what, and where the numbers come from">
      <Card className="flex flex-col gap-4 text-sm leading-relaxed">
        <p>
          <strong>Scheme.</strong> DWC-FastAuth was led by M. Zohaib Chaudhary in the Security and Privacy of Emerging
          Network (SPEN) lab at the University of Southern Mississippi. The lab is led by Dr. Ahmed Sherif.
        </p>
        <p>
          <strong>Authors.</strong> The author list for the DWC-FastAuth manuscript is not final, so this page prints
          none. The older Chebyshev-only draft in the package prints Zohaib Chaudhary and Ahmed B. T. Sherif, under a
          different title.
        </p>
        <p>
          <strong>Code, benchmarks and Raspberry Pi runs.</strong> Muhammad Sabih Ul Hussnain.
        </p>
        <p>
          <strong>Sources.</strong> The DWC-FastAuth master plan, the C++ benchmark and its two JSON result files
          (desktop and Raspberry Pi), the Tamarin model and log, and the Pi scalability report and CSV files.
        </p>
        <p className="text-xs text-muted-foreground">
          This page is an independent explainer. Diagrams and charts are rebuilt for illustration from the numbers in
          those files. It makes no claim of novelty and names no venue.
        </p>
      </Card>
    </Section>
  );
}
