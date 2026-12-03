import BlurFade from "@/components/magicui/blur-fade";
import { LinkRow, SectionTitle, Tags } from "@/components/section/links";
import { DATA } from "@/data/resume";

export function FeaturedProject() {
  const f = DATA.featured;
  return (
    <div className="relative overflow-hidden rounded-2xl border border-brand/40 bg-card p-5 shadow-sm sm:p-7">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-brand/15 blur-3xl"
      />
      <div className="relative flex flex-col gap-4">
        <div className="flex items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/infalytics-mark.svg"
            alt=""
            width={56}
            height={56}
            className="size-14 rounded-xl border bg-white p-2 dark:hidden"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/infalytics-mark-reverse.svg"
            alt=""
            width={56}
            height={56}
            className="hidden size-14 rounded-xl border bg-[#111418] p-2 dark:block"
          />
          <div className="min-w-0">
            <span className="mb-1 inline-block rounded-full bg-brand px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-brand-foreground">
              Featured
            </span>
            <h3 className="text-2xl font-bold tracking-tight">{f.title}</h3>
          </div>
        </div>
        <p className="font-medium text-foreground">{f.kicker}</p>
        <div className="flex flex-col gap-3 text-[15px] leading-relaxed text-muted-foreground">
          {f.description.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <LinkRow links={f.links} />
      </div>
    </div>
  );
}

type Logo = { src?: string; initials?: string; bare?: boolean };

function LogoTile({ logo }: { logo: Logo }) {
  const tile =
    "flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border";
  if (logo.src) {
    return (
      <span
        className={`${tile} ${logo.bare ? "" : "bg-white p-1.5"}`}
        aria-hidden
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logo.src}
          alt=""
          width={48}
          height={48}
          loading="lazy"
          className={logo.bare ? "size-full object-cover" : "size-full object-contain"}
        />
      </span>
    );
  }
  return (
    <span
      className={`${tile} bg-white font-mono text-sm font-bold tracking-tight text-[#111418] dark:bg-[#111418] dark:text-white`}
      aria-hidden
    >
      {logo.initials}
    </span>
  );
}

export default function ProjectsSection() {
  return (
    <div className="flex flex-col gap-5">
      <SectionTitle>Projects</SectionTitle>
      <BlurFade inView>
        <FeaturedProject />
      </BlurFade>
      <div className="grid grid-cols-1 gap-4">
        {DATA.projects.map((p) => (
          <BlurFade key={p.title} inView>
            <article className="flex h-full flex-col gap-3 rounded-2xl border bg-card p-5">
              <div className="flex items-center gap-3">
                <LogoTile logo={p.logo} />
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold tracking-tight">{p.title}</h3>
                  <p className="font-mono text-xs text-muted-foreground">{p.dates}</p>
                </div>
              </div>
              <div className="flex flex-col gap-2 text-sm leading-relaxed text-muted-foreground">
                {p.description.map((d) => (
                  <p key={d}>{d}</p>
                ))}
              </div>
              <Tags items={p.technologies} />
              <LinkRow links={p.links} className="mt-1" />
            </article>
          </BlurFade>
        ))}
      </div>
    </div>
  );
}
