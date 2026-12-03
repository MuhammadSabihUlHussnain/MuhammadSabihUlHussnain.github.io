"use client";

import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";

type ClassStats = { map50: number; precision: number; recall: number; boxes: number };
type Meta = {
  imgsz: number;
  metrics: {
    overall: { map50: number; map50_95: number; precision: number; recall: number; images: number; boxes: number };
    per_class: Record<string, ClassStats>;
  };
};

type Metric = "map50" | "precision" | "recall";
type SortKey = "score" | "name" | "boxes";

const METRICS: { id: Metric; label: string }[] = [
  { id: "map50", label: "mAP50" },
  { id: "precision", label: "Precision" },
  { id: "recall", label: "Recall" },
];
const SORTS: { id: SortKey; label: string }[] = [
  { id: "score", label: "By score" },
  { id: "name", label: "By name" },
  { id: "boxes", label: "By test boxes" },
];

// From the public sonar-detector README, "Training data and credits".
const DATASETS: { group: string; items: { name: string; sonar: string; license: string }[] }[] = [
  {
    group: "Forward-looking and imaging sonar",
    items: [
      { name: "UATD", sonar: "Tritech Gemini 1200ik FLS", license: "CC BY 4.0" },
      { name: "Forward-looking sonar detection dataset (Nankai)", sonar: "Oculus M1200d FLS", license: "not stated" },
      { name: "Marine Debris FLS", sonar: "ARIS Explorer 3000", license: "CC BY-NC-SA 4.0" },
      { name: "Caltech Fish Counting", sonar: "ARIS / DIDSON", license: "MIT" },
    ],
  },
  {
    group: "Side-scan sonar",
    items: [
      { name: "AI4Shipwrecks", sonar: "EdgeTech 2205", license: "CC BY 4.0" },
      { name: "SCTD", sonar: "Klein", license: "not stated" },
      { name: "MILCO/NOMBO", sonar: "side-scan", license: "CC BY 4.0" },
      { name: "AquaScan-1K", sonar: "side-scan", license: "MIT" },
      { name: "GhostVision", sonar: "side-scan", license: "CC BY-SA 4.0" },
    ],
  },
];

const WEAK = 0.5;
const nice = (k: string) => (k === "rov" ? "ROV" : k.replace(/_/g, " "));
const fmt = (v: number) => v.toFixed(3);
const chip =
  "inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

function Chips<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { id: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={value === o.id}
          onClick={() => onChange(o.id)}
          className={cn(
            chip,
            value === o.id ? "border-brand bg-brand text-brand-foreground" : "bg-card hover:bg-muted",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function SonarExplorer() {
  const [meta, setMeta] = useState<Meta | null>(null);
  const [failed, setFailed] = useState(false);
  const [metric, setMetric] = useState<Metric>("map50");
  const [sort, setSort] = useState<SortKey>("score");

  useEffect(() => {
    let live = true;
    fetch("/play/sonar/meta.json")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("bad response"))))
      .then((d: Meta) => live && setMeta(d))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, []);

  const rows = useMemo(() => {
    if (!meta) return [];
    const list = Object.entries(meta.metrics.per_class).map(([name, s]) => ({ name, ...s }));
    list.sort((a, b) =>
      sort === "name"
        ? a.name.localeCompare(b.name)
        : sort === "boxes"
          ? b.boxes - a.boxes
          : b[metric] - a[metric],
    );
    return list;
  }, [meta, metric, sort]);

  if (failed) {
    return <p role="alert" className="p-6 text-sm">The results did not load. Please close this and try again.</p>;
  }
  if (!meta) {
    return <p role="status" className="p-6 text-sm text-muted-foreground">Loading the results.</p>;
  }

  const o = meta.metrics.overall;
  const weak50 = Object.entries(meta.metrics.per_class)
    .filter(([, c]) => c.map50 < WEAK)
    .sort((a, b) => a[1].map50 - b[1].map50)
    .map(([k]) => nice(k));
  const weakText =
    weak50.length > 1 ? `${weak50.slice(0, -1).join(", ")} and ${weak50[weak50.length - 1]}` : weak50.join("");
  const metricLabel = METRICS.find((m) => m.id === metric)!.label;
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 p-4 pb-10 sm:p-6">
      <section aria-labelledby="sx-overall" className="flex flex-col gap-3">
        <h3 id="sx-overall" className="text-base font-semibold">
          Overall results
        </h3>
        <dl className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[
            ["mAP50", fmt(o.map50)],
            ["Precision", fmt(o.precision)],
            ["Recall", fmt(o.recall)],
            ["mAP50-95", fmt(o.map50_95)],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl border bg-card p-3">
              <dt className="text-xs text-muted-foreground">{k}</dt>
              <dd className="font-mono text-xl font-semibold tabular-nums">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="text-sm text-muted-foreground">
          Scores on {o.images.toLocaleString("en-US")} held-out test images at {meta.imgsz} px.
          They hold {o.boxes.toLocaleString("en-US")} labeled boxes. mAP50 is a score from 0 to 1 for how
          well the detected boxes match the labeled ones.
        </p>
      </section>

      <section aria-labelledby="sx-classes" className="flex flex-col gap-3">
        <h3 id="sx-classes" className="text-base font-semibold">
          Score for each class
        </h3>
        <Chips label="Metric" value={metric} options={METRICS} onChange={setMetric} />
        <Chips label="Sort" value={sort} options={SORTS} onChange={setSort} />
        <p className="text-sm text-muted-foreground">
          Showing {metricLabel} for the {rows.length} classes with test boxes. Scores under{" "}
          {WEAK.toFixed(1)} are marked as weak.
        </p>
        <ul className="flex flex-col gap-1.5" aria-label={`${metricLabel} for each class`}>
          {rows.map((r) => {
            const v = r[metric];
            const weak = v < WEAK;
            return (
              <li key={r.name} className="grid grid-cols-[6.5rem_1fr_3.25rem] items-center gap-2 min-[400px]:grid-cols-[7.5rem_1fr_3.25rem]">
                <div className="min-w-0">
                  <div className="break-words text-sm font-medium capitalize leading-tight">{nice(r.name)}</div>
                  <div className="text-[11px] text-muted-foreground">
                    {r.boxes.toLocaleString("en-US")} boxes
                  </div>
                </div>
                <div
                  role="img"
                  aria-label={`${nice(r.name)}: ${metricLabel} ${fmt(v)}${weak ? ", weak" : ""}`}
                  className="h-4 overflow-hidden rounded-full bg-muted"
                >
                  <div
                    className={cn(
                      "h-full rounded-full motion-safe:transition-[width] motion-safe:duration-300",
                      weak ? "bg-destructive" : "bg-brand",
                    )}
                    style={{ width: `${Math.max(v, 0.005) * 100}%` }}
                  />
                </div>
                <div className="text-right font-mono text-sm tabular-nums">
                  {fmt(v)}
                  {weak ? <span className="sr-only"> (weak)</span> : null}
                </div>
              </li>
            );
          })}
        </ul>
        <p className="text-sm">
          <span className="inline-block size-2.5 rounded-full bg-destructive align-baseline" aria-hidden />{" "}
          <span className="font-medium">Weak classes:</span> {weakText} score below 0.5 mAP50. Ship is
          at {fmt(meta.metrics.per_class.ship.map50)}.
        </p>
      </section>

      <section aria-labelledby="sx-data" className="flex flex-col gap-3">
        <h3 id="sx-data" className="text-base font-semibold">
          Training data: 9 public datasets
        </h3>
        {DATASETS.map((g) => (
          <div key={g.group} className="flex flex-col gap-2">
            <h4 className="text-sm font-medium text-muted-foreground">
              {g.group} ({g.items.length})
            </h4>
            <ul className="flex flex-col gap-2">
              {g.items.map((d) => (
                <li key={d.name} className="rounded-xl border bg-card p-3">
                  <div className="text-sm font-medium">{d.name}</div>
                  <div className="mt-1 flex flex-wrap gap-1.5 text-xs">
                    <span className="rounded-full bg-muted px-2.5 py-1">{d.sonar}</span>
                    <span className="rounded-full border px-2.5 py-1">License: {d.license}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className="text-sm text-muted-foreground">
          Sample images come from UATD, Caltech Fish Counting, AI4Shipwrecks, MILCO, AquaScan and
          GhostVision under the licenses above. Part of the training data is non-commercial (Marine
          Debris FLS), so treat the model as a research demo, not for commercial use.
        </p>
        <p className="text-sm text-muted-foreground">
          Model architecture: Ultralytics YOLO26 (AGPL-3.0).
        </p>
      </section>
    </div>
  );
}
