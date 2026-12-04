"use client";

import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";

type Item = {
  id: string;
  name: string;
  qty: number;
  unit: number;
  total: number;
  category: string;
  vendor: string;
};
type Data = { cap: number; total: number; categories: Record<string, number>; items: Item[] };

const money = (v: number) => `$${v.toFixed(2)}`;
const cap1 = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const chip =
  "inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

export function RobotBudget() {
  const [data, setData] = useState<Data | null>(null);
  const [failed, setFailed] = useState(false);
  const [cat, setCat] = useState<string>("all");

  useEffect(() => {
    let live = true;
    fetch("/play/robot/bom.json")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("bad response"))))
      .then((d: Data) => live && setData(d))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, []);

  const shown = useMemo(
    () => (data ? data.items.filter((i) => cat === "all" || i.category === cat) : []),
    [data, cat],
  );

  if (failed) {
    return <p role="alert" className="p-6 text-sm">The parts list did not load. Please close this and try again.</p>;
  }
  if (!data) {
    return <p role="status" className="p-6 text-sm text-muted-foreground">Loading the parts list.</p>;
  }

  const cats = Object.entries(data.categories);
  const pct = (v: number) => `${Math.min(100, (v / data.cap) * 100)}%`;
  const shownTotal = shown.reduce((s, i) => s + i.total, 0);
  const left = data.cap - data.total;

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-5 p-4 pb-10 sm:p-6">
      <section aria-labelledby="robot-total-h" className="rounded-xl border bg-card p-4">
        <h3 id="robot-total-h" className="text-sm font-semibold">
          Robot budget
        </h3>
        <p className="mt-1 text-2xl font-semibold tabular-nums">
          {money(data.total)} <span className="text-base font-normal text-muted-foreground">of {money(data.cap)} cap</span>
        </p>
        <div
          role="img"
          aria-label={`${money(data.total)} spent of the ${money(data.cap)} cap. ${money(left)} left.`}
          className="mt-3 flex h-4 overflow-hidden rounded-full bg-muted"
        >
          <div className="h-full bg-brand" style={{ width: pct(data.total) }} />
        </div>
        <p className="mt-2 text-sm text-muted-foreground">{money(left)} left under the cap.</p>
      </section>

      <section aria-labelledby="robot-cat-h">
        <h3 id="robot-cat-h" className="mb-2 text-sm font-semibold">
          Spending by category
        </h3>
        <ul className="flex flex-col gap-2">
          {cats.map(([name, v]) => (
            <li key={name} className="grid grid-cols-[6.5rem_1fr_4.5rem] items-center gap-2 text-sm sm:grid-cols-[8rem_1fr_5rem]">
              <span className="truncate">{cap1(name)}</span>
              <span aria-hidden className="h-3 overflow-hidden rounded-full bg-muted">
                <span className="block h-full rounded-full bg-brand" style={{ width: pct(v) }} />
              </span>
              <span className="text-right tabular-nums">{money(v)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-muted-foreground">Bars show each category against the full cap.</p>
      </section>

      <section aria-labelledby="robot-items-h">
        <h3 id="robot-items-h" className="mb-2 text-sm font-semibold">
          Items
        </h3>
        <ul aria-label="Filter by category" className="mb-3 flex flex-wrap gap-2">
          {["all", ...cats.map(([n]) => n)].map((c) => (
            <li key={c}>
              <button
                type="button"
                aria-pressed={cat === c}
                onClick={() => setCat(c)}
                className={cn(
                  chip,
                  cat === c ? "border-brand bg-brand text-brand-foreground" : "bg-card hover:bg-muted",
                )}
              >
                {c === "all" ? "All" : cap1(c)}
              </button>
            </li>
          ))}
        </ul>

        <div
          aria-hidden
          className="hidden grid-cols-[1fr_4rem_5rem_5rem] gap-3 border-b px-3 pb-2 text-xs font-medium text-muted-foreground sm:grid"
        >
          <span>Item</span>
          <span className="text-right">Qty</span>
          <span className="text-right">Unit</span>
          <span className="text-right">Line total</span>
        </div>
        <ul aria-live="polite" className="divide-y rounded-xl border sm:rounded-t-none">
          {shown.map((i) => (
            <li
              key={i.id}
              className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-1 px-3 py-3 text-sm sm:grid-cols-[1fr_4rem_5rem_5rem] sm:items-baseline"
            >
              <span className="min-w-0 break-words font-medium sm:font-normal">
                {i.name}
                <span className="block text-xs text-muted-foreground">
                  {cap1(i.category)} · {i.vendor}
                </span>
              </span>
              <span className="text-right font-semibold tabular-nums sm:order-4 sm:font-normal">{money(i.total)}</span>
              <span className="col-span-2 text-xs text-muted-foreground sm:hidden">
                {i.qty} × {money(i.unit)}
              </span>
              <span className="hidden text-right tabular-nums sm:order-2 sm:block">{i.qty}</span>
              <span className="hidden text-right tabular-nums sm:order-3 sm:block">{money(i.unit)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-sm tabular-nums" aria-live="polite">
          {cat === "all" ? "All items" : cap1(cat)}: {shown.length} lines, {money(shownTotal)}.
        </p>
      </section>

      <p className="text-xs text-muted-foreground">
        Prices are estimates from the team parts list (Sept 2026). Spares, tools and the practice arena are not counted
        in the cap. The race-car body in the 3D model is not in this total. The design notes put it at about $22 more.
      </p>
    </div>
  );
}
