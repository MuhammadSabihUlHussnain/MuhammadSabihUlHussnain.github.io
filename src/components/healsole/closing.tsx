import { Card, Section } from "./shared";

const LIMITS = [
  {
    t: "Only 40 % valid yield",
    d: "Optical PPG is sensitive to contact pressure and motion. Future work: spring-loaded sensor housings, conformable substrates or other sensor placements.",
  },
  {
    t: "Not medical-grade",
    d: "The system was not built or validated for clinical accuracy. Clinical use would need medical-grade sensors, careful calibration and validation.",
  },
  {
    t: "No long runs tested",
    d: "Extended operation was not evaluated. Power optimisation and thermal management during long motor use remain to be done.",
  },
  {
    t: "Next: machine learning",
    d: "The modular software is meant to support machine learning for gait analysis and automated session optimisation.",
  },
];

export function Limitations() {
  return (
    <Section
      id="limits"
      kicker="Honest edges"
      title="Limits and next steps"
      intro="The paper tests a low-cost, open architecture. It does not claim clinical accuracy."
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
    <Section id="credits" kicker="Credits" title="Citation, ownership and thanks">
      <Card className="flex flex-col gap-4 text-sm leading-relaxed">
        <p>
          Zain Chaudhary, Zohaib Chaudhary, Muhammad Sabih, Prabin Bajgai, Ahmed Sherif, and Teresa Patton, &ldquo;Heal
          Sole: A Smart Insole Platform for Physiological Monitoring and Active Ankle Rehabilitation,&rdquo; IEEE
          Midwest Symposium on Circuits and Systems (MWSCAS), 2026. Accepted.
        </p>
        <p className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2">
          <strong>Ownership.</strong> Teresa Patton, DPT, is the sole inventor and owner of Heal Sole&trade;. All
          intellectual property, patent rights and commercialization rights related to the device are retained
          exclusively by the inventor.
        </p>
        <p>
          <strong>Funding.</strong> This work was supported by the University of Southern Mississippi.
          <br />
          <strong>Acknowledgment.</strong> The Security and Privacy of Emerging Network (SPEN) research lab at the
          University of Southern Mississippi made this work possible.
        </p>
        <p className="text-muted-foreground">
          Paper accepted at IEEE MWSCAS 2026. A link will be added when it is published.
        </p>
        <p className="text-xs text-muted-foreground">
          This page is an independent explainer written from the paper. Diagrams and animations are rebuilt for
          illustration. Simulated traces are labelled as simulated. Only aggregate results are shown.
        </p>
      </Card>
    </Section>
  );
}
