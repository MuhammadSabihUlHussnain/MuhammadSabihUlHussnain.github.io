import BlurFade from "@/components/magicui/blur-fade";
import { Disclosure } from "@/components/section/disclosure";
import { LinkRow, SectionTitle, Tags } from "@/components/section/links";
import { LogoTile, type Logo } from "@/components/section/logo-tile";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";

type Project = {
  id?: string;
  title: string;
  logo?: Logo;
  dates?: string;
  kicker?: string;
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

        {p.technologies ? <Tags items={p.technologies} /> : null}

        {p.more?.length ? (
          <Disclosure label={p.title}>
            {p.more.map((m) => (
              <p key={m}>{m}</p>
            ))}
          </Disclosure>
        ) : null}

        {p.links.length ? <LinkRow links={p.links} className="mt-auto pt-1" /> : null}
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  const f = DATA.featured;
  const projects = DATA.projects as readonly (Project & { logo: Logo })[];
  return (
    <div className="flex flex-col gap-5">
      <SectionTitle>Projects</SectionTitle>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
        <BlurFade inView className="md:col-span-2">
          <ProjectCard
            p={f}
            logo={{ src: "/infalytics-mark.svg", srcDark: "/infalytics-mark-reverse.svg" }}
            featured
            wide
            eager
          />
        </BlurFade>
        {projects.map((p, i) => {
          const last = i === projects.length - 1 && projects.length % 2 === 1;
          return (
            <BlurFade key={p.title} inView className={cn("h-full", last && "md:col-span-2")}>
              <ProjectCard p={p} logo={p.logo} wide={last} />
            </BlurFade>
          );
        })}
      </div>
    </div>
  );
}
