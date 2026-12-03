"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

/** Mount children only once the box is near the viewport. */
function useNearView<T extends HTMLElement>(margin = "400px") {
  const ref = useRef<T>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [near, margin]);
  return [ref, near] as const;
}

function Placeholder({ className }: { className: string }) {
  return (
    <div
      aria-hidden
      className={`rounded-xl border bg-muted/40 ${className}`}
    />
  );
}

const InfalyticsDemo = dynamic(
  () => import("@/components/interactive/infalytics-demo").then((m) => m.InfalyticsDemo),
  { ssr: false, loading: () => <Placeholder className="h-[36rem] sm:h-[30rem]" /> },
);

const DwcExplainer = dynamic(
  () => import("@/components/interactive/dwc-explainer").then((m) => m.DwcExplainer),
  { ssr: false, loading: () => <Placeholder className="h-[12rem]" /> },
);

export function LazyInfalyticsDemo() {
  const [ref, near] = useNearView<HTMLDivElement>();
  return (
    <div ref={ref} className="h-[36rem] sm:h-[30rem]">
      {near ? <InfalyticsDemo /> : <Placeholder className="h-full" />}
    </div>
  );
}

export function LazyDwcExplainer() {
  const [ref, near] = useNearView<HTMLDivElement>();
  return (
    <div ref={ref} className="min-h-[12rem]">
      {near ? <DwcExplainer /> : <Placeholder className="h-[12rem]" />}
    </div>
  );
}

const loadingBox = () => (
  <p role="status" className="p-6 text-sm text-muted-foreground">
    Loading.
  </p>
);

const SonarExplorer = dynamic(
  () => import("@/components/interactive/sonar-explorer").then((m) => m.SonarExplorer),
  { ssr: false, loading: loadingBox },
);

const FaxbridgeExplorer = dynamic(
  () => import("@/components/interactive/faxbridge-explorer").then((m) => m.FaxbridgeExplorer),
  { ssr: false, loading: loadingBox },
);

/** Each explorer loads its code and data only when its sheet is opened. */
export const LazySonarExplorer = SonarExplorer;
export const LazyFaxbridgeExplorer = FaxbridgeExplorer;

const RobotViewer = dynamic(
  () => import("@/components/interactive/robot-viewer").then((m) => m.RobotViewer),
  { ssr: false, loading: loadingBox },
);

const RobotBudget = dynamic(
  () => import("@/components/interactive/robot-budget").then((m) => m.RobotBudget),
  { ssr: false, loading: loadingBox },
);

export const LazyRobotViewer = RobotViewer;
export const LazyRobotBudget = RobotBudget;
