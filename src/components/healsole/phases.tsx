"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";
import { Card, Section, chip, chipOff, chipOn } from "./shared";

const PHASES = [
  {
    id: "p1",
    tab: "1 Plywood",
    title: "Phase 1: preliminary physical prototype",
    lead: "A laser-cut plywood enclosure, chosen for low cost, easy changes and quick turnaround.",
    points: [
      "Set the overall insole dimensions and thickness limits.",
      "Check space for sensors and wiring.",
      "Assess early ergonomics and mechanical stability.",
    ],
    note: "This phase did not aim at sensor accuracy. It was meant to find mechanical conflicts, pressure points and layout limits early. The drawings and layout schematics fed the next stage.",
  },
  {
    id: "p2",
    tab: "2 Sensors + software",
    title: "Phase 2: sensor integration and software",
    lead: "Turn the prototype into a working sensing system, with a web app built in parallel.",
    points: [
      "Reliable signals from the embedded sensors.",
      "Synchronised multi-sensor data streams.",
      "A stable channel from hardware to software.",
    ],
    note: "Modular software let sensing, transmission and visualisation be tested on their own. Debugging dealt with signal noise, intermittent connectivity and data latency. A functional test report documented responsiveness, continuity and reliability.",
  },
  {
    id: "p3",
    tab: "3 3D-printed",
    title: "Phase 3: final 3D-printed prototype",
    lead: "A custom 3D-printed housing replaced the plywood one.",
    points: [
      "Better dimensional precision, structure and alignment.",
      "Optimised internal layout for stability and comfort.",
      "End-to-end validation under integrated operation, plus a refined web UI.",
    ],
    note: "It remains a non-clinical, prototype-level platform for academic exploration, not for commercial or medical use.",
  },
];

export function Phases() {
  const [i, setI] = useState(0);
  const p = PHASES[i];
  return (
    <Section
      id="phases"
      kicker="Build story"
      title="Three phases, from plywood to print"
      intro="The team built in steps, to cut technical risk and check each idea before adding complexity."
    >
      <Card className="flex flex-col gap-4">
        <div role="group" aria-label="Development phases" className="grid grid-cols-3 gap-2">
          {PHASES.map((x, n) => (
            <button
              key={x.id}
              type="button"
              aria-pressed={i === n}
              onClick={() => setI(n)}
              className={cn(chip, "text-center", i === n ? chipOn : chipOff)}
            >
              {x.tab}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="flex flex-col gap-3">
          <h3 className="font-semibold">{p.title}</h3>
          <p className="text-sm leading-relaxed">{p.lead}</p>
          <ul className="list-disc space-y-1 pl-5 text-sm">
            {p.points.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <p className="text-sm leading-relaxed text-muted-foreground">{p.note}</p>
          {i === 2 ? (
            <figure className="grid gap-2 sm:grid-cols-2">
              <div className="overflow-hidden rounded-lg border bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/healsole/enclosure-side.jpg"
                  alt="CAD view of the enclosure: a rounded open-top housing with side walls and a rectangular module at one end."
                  width={800}
                  height={800}
                  loading="lazy"
                  className="h-auto w-full"
                />
              </div>
              <div className="overflow-hidden rounded-lg border bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/healsole/enclosure-top.jpg"
                  alt="CAD top view of the enclosure: an open rectangular cavity with rounded side walls."
                  width={900}
                  height={742}
                  loading="lazy"
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="text-xs text-muted-foreground sm:col-span-2">
                CAD views of the enclosure design. Not the paper&apos;s Fig. 2.
              </figcaption>
            </figure>
          ) : null}
        </div>
      </Card>

      <aside
        aria-label="My part"
        className="rounded-xl border-2 border-brand/40 bg-brand/5 p-4 sm:p-5"
      >
        <p className="font-mono text-xs uppercase tracking-wider text-brand">My part</p>
        <p className="mt-1.5 leading-relaxed">
          Electronics integration and fabrication, taking the hardware from the laser-cut plywood prototype to the
          3D-printed enclosure.
        </p>
        <p className="mt-2 text-xs text-muted-foreground">
          This is my own account. The paper does not say who did which part.
        </p>
      </aside>
    </Section>
  );
}
