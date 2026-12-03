import Link from "next/link";
import { ArrowRight } from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";
import { Disclosure } from "@/components/section/disclosure";
import { SectionTitle, Tags } from "@/components/section/links";
import { LazyDwcExplainer } from "@/components/interactive/lazy";
import { DATA } from "@/data/resume";

type Research = {
  id?: string;
  title: string;
  line: string;
  summary: string;
  more?: readonly string[];
  tags?: readonly string[];
  citation?: string;
  page?: { label: string; href: string };
};

export default function ResearchSection() {
  const research = DATA.research as readonly Research[];
  return (
    <section id="research" className="flex scroll-mt-6 flex-col gap-4">
      <SectionTitle anchor="research">Research and publications</SectionTitle>
      {research.map((r) => (
        <BlurFade key={r.title} inView>
          <article
            id={r.id}
            className="flex scroll-mt-6 flex-col gap-3 rounded-2xl border bg-card p-5"
          >
            <div>
              <h3 className="text-balance text-lg font-semibold leading-snug tracking-tight">
                {r.title}
              </h3>
              <p className="mt-1 font-mono text-xs leading-relaxed text-muted-foreground">
                {r.line}
              </p>
            </div>
            <p className="text-[15px] leading-relaxed text-foreground/85">{r.summary}</p>
            {r.id === "dwc" ? <LazyDwcExplainer /> : null}
            {r.tags ? <Tags items={r.tags} /> : null}
            {r.more?.length ? (
              <Disclosure label={r.title}>
                {r.more.map((m) => (
                  <p key={m}>{m}</p>
                ))}
              </Disclosure>
            ) : null}
            {r.page ? (
              <Link
                href={r.page.href}
                className="inline-flex min-h-11 w-fit items-center gap-2 rounded-xl bg-brand px-4 text-sm font-semibold text-brand-foreground transition-colors hover:bg-brand/90"
              >
                {r.page.label}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            ) : null}
            {r.citation ? (
              <p className="border-l-2 border-brand/50 pl-3 text-xs leading-relaxed text-muted-foreground">
                {r.citation}
              </p>
            ) : null}
          </article>
        </BlurFade>
      ))}
    </section>
  );
}
