import BlurFade from "@/components/magicui/blur-fade";
import { LogoTile } from "@/components/section/logo-tile";
import { SectionTitle } from "@/components/section/links";
import { DATA } from "@/data/resume";
import { ChevronRightIcon } from "lucide-react";

export default function NowSection() {
  return (
    <section id="now" aria-labelledby="now-title" className="flex flex-col gap-3">
      <SectionTitle id="now-title" anchor="now">Right now</SectionTitle>
      <BlurFade delay={0.16}>
        <ul className="overflow-hidden rounded-2xl border bg-card shadow-sm">
          {DATA.now.map((n) => (
            <li key={n.title} className="border-b last:border-b-0">
              <a
                href={n.href}
                className="group flex min-h-[4.5rem] items-center gap-3.5 px-4 py-3 transition-colors hover:bg-muted/60 focus-visible:bg-muted/60 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand"
              >
                <LogoTile logo={n.logo} size="sm" lazy={false} />
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-semibold leading-snug tracking-tight">
                    {n.title}
                  </span>
                  <span className="mt-0.5 block text-sm leading-snug text-muted-foreground">
                    {n.line}
                  </span>
                </span>
                <ChevronRightIcon
                  className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                  aria-hidden
                />
              </a>
            </li>
          ))}
        </ul>
      </BlurFade>
    </section>
  );
}
