"use client";

import BlurFade from "@/components/magicui/blur-fade";
import { Disclosure } from "@/components/section/disclosure";
import { LinkRow, SectionTitle, Tags } from "@/components/section/links";
import { LogoTile, type Logo } from "@/components/section/logo-tile";
import { DATA } from "@/data/resume";
import { DemoSheet } from "@/components/interactive/demo-sheet";
import {
  LazyFaxbridgeExplorer,
  LazyInfalyticsDemo,
  LazyRobotBudget,
  LazyRobotViewer,
  LazySonarExplorer,
} from "@/components/interactive/lazy";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type Project = {
  id?: string;
  title: string;
  logo?: Logo;
  dates?: string;
  kicker?: string;
  categories?: readonly string[];
  tryIt?: { href: string; title: string; download?: string };
  image?: { src: string; alt: string };
  summary: string;
  proof?: string;
  more?: readonly string[];
  technologies?: readonly string[];
  links: readonly { label: string; href: string }[];
};

function ProjectCard({
  p,
  logo,
  wide = false,
  featured = false,
  eager = false,
}: {
  p: Project;
  logo: Logo;
  wide?: boolean;
  featured?: boolean;
  eager?: boolean;
}) {
  const dates = p.dates ?? p.kicker;
  return (
    <article
      id={p.id}
      className={cn(
        "relative flex h-full scroll-mt-6 flex-col overflow-hidden rounded-2xl border bg-card",
        featured && "border-brand/40 shadow-sm",
      )}
    >
      {p.image ? (
        <div className="overflow-hidden border-b bg-muted">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={p.image.src}
            alt={p.image.alt}
            width={960}
            height={600}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            className={cn(
              "block aspect-[16/10] max-h-[200px] w-full object-cover object-top dark:brightness-90 md:max-h-none",
              wide && "md:aspect-[2/1]"
            )}
          />
        </div>
      ) : (
        /* No public page to show: a logo banner keeps rows level on wide screens. */
        <div
          aria-hidden
          className="hidden aspect-[16/10] items-center justify-center border-b bg-muted/40 [background-image:radial-gradient(color-mix(in_oklab,var(--foreground)_14%,transparent)_1px,transparent_1.4px)] [background-size:18px_18px] md:flex"
        >
          <LogoTile logo={logo} size="lg" className="shadow-sm" />
        </div>
      )}

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center gap-3">
          <div className={cn(!p.image && "md:hidden", "contents")}>
            <LogoTile logo={logo} lazy={!eager} />
          </div>
          <div className="min-w-0">
            <h3
              className={cn(
                "text-balance font-semibold leading-snug tracking-tight",
                featured ? "text-xl" : "text-lg"
              )}
            >
              {p.title}
              {featured ? (
                <span className="ml-2 inline-block -translate-y-0.5 rounded-full bg-brand px-2 py-0.5 align-middle text-[10px] font-semibold uppercase tracking-wide text-brand-foreground">
                  Featured
                </span>
              ) : null}
            </h3>
            {dates ? (
              <p className="font-mono text-xs text-muted-foreground">{dates}</p>
            ) : null}
          </div>
        </div>

        <p className="text-[15px] leading-relaxed text-foreground/85">{p.summary}</p>

        {p.proof ? (
          <p className="border-l-2 border-brand pl-3 text-sm font-medium leading-snug text-foreground">
            {p.proof}
          </p>
        ) : null}

        {p.id === "infalytics" ? <LazyInfalyticsDemo /> : null}

        {p.technologies ? <Tags items={p.technologies} /> : null}

        {p.more?.length ? (
          <Disclosure label={p.title}>
            {p.more.map((m) => (
              <p key={m}>{m}</p>
            ))}
          </Disclosure>
        ) : null}

        {p.links.length || p.tryIt || p.id === "faxbridge" || p.id === "mazevo" || p.id === "robot" ? (
          <div className="mt-auto flex flex-wrap gap-2 pt-1">
            {p.tryIt ? (
              <DemoSheet
                href={p.tryIt.href}
                title={p.tryIt.title}
                download={p.tryIt.download}
                projectTitle={p.title}
              />
            ) : null}
            {p.id === "sonar-detector" ? (
              <DemoSheet
                variant="secondary"
                label="Explore the results"
                title="Sonar Object Detector results"
                projectTitle={p.title}
              >
                <LazySonarExplorer />
              </DemoSheet>
            ) : null}
            {p.id === "faxbridge" ? (
              <DemoSheet
                label="Try the fax desk"
                title="FaxBridge fax desk demo"
                note="Demo faxes. Fictional patients."
                projectTitle={p.title}
              >
                <LazyFaxbridgeExplorer />
              </DemoSheet>
            ) : null}
            {p.id === "robot" ? (
              <>
                <DemoSheet label="See the 3D model" title="SoutheastCon 2027 robot, 3D model" projectTitle={p.title}>
                  <LazyRobotViewer />
                </DemoSheet>
                <DemoSheet
                  variant="secondary"
                  label="Parts and budget"
                  title="SoutheastCon 2027 robot, parts and budget"
                  projectTitle={p.title}
                >
                  <LazyRobotBudget />
                </DemoSheet>
              </>
            ) : null}
            {p.id === "mazevo" ? (
              <DemoSheet
                href="/play/mazevo/report.html?demo"
                label="Try the demo"
                title="Setup Planner demo"
                note="Made-up sample data. Not real bookings."
                projectTitle={p.title}
              />
            ) : null}
            <LinkRow links={p.links} className="contents" />
          </div>
        ) : null}
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  const [filter, setFilter] = useState("all");
  const f = DATA.featured as unknown as Project;
  const projects = DATA.projects as unknown as readonly (Project & { logo: Logo })[];
  // Infalytics always comes first in any filter that includes it.
  const all = [{ ...f, logo: { src: "/infalytics-mark.svg", srcDark: "/infalytics-mark-reverse.svg" } as Logo }, ...projects];
  const shown = all.filter((p) => filter === "all" || p.categories?.includes(filter));
  const label = DATA.filters.find((x) => x.id === filter)?.label ?? "All";
  return (
    <div className="flex flex-col gap-4">
      <SectionTitle anchor="projects">Projects</SectionTitle>
      <div
        role="group"
        aria-label="Filter projects"
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:-mx-6 sm:px-6 md:mx-0 md:flex-wrap md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {DATA.filters.map((c) => {
          const on = filter === c.id;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(c.id)}
              className={cn(
                "h-11 shrink-0 cursor-pointer rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
                on
                  ? "border-brand bg-brand text-brand-foreground"
                  : "bg-card hover:bg-muted"
              )}
            >
              {c.label}
            </button>
          );
        })}
      </div>
      <p role="status" aria-live="polite" className="sr-only">
        Showing {shown.length} {shown.length === 1 ? "project" : "projects"}: {label}
      </p>
      <motion.div layout className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p, i) => {
            const isFeatured = p.id === "infalytics";
            const rest = shown.length - (shown[0]?.id === "infalytics" ? 1 : 0);
            const last =
              !isFeatured && i === shown.length - 1 && rest % 2 === 1 && rest > 0;
            const alone = shown.length === 1;
            return (
              <motion.div
                key={p.title}
                layout="position"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className={cn("h-full", (isFeatured || last || alone) && "md:col-span-2")}
              >
                <BlurFade inView className="h-full">
                  <ProjectCard
                    p={p}
                    logo={p.logo}
                    featured={isFeatured}
                    wide={isFeatured || last || alone}
                    eager={isFeatured}
                  />
                </BlurFade>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
