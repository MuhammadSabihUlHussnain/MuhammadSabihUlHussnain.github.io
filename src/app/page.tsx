import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import ContactSection from "@/components/section/contact-section";
import { ContactActions } from "@/components/section/contact-actions";
import { HeroAvatar } from "@/components/section/hero-avatar";
import { SectionTitle } from "@/components/section/links";
import NowSection from "@/components/section/now-section";
import ProjectsSection from "@/components/section/projects-section";
import ResearchSection from "@/components/section/research-section";
import WorkSection from "@/components/section/work-section";
import { BuildsLine, HeroDots, HeroStats } from "@/components/interactive/hero-extras";
import { DATA } from "@/data/resume";

const D = 0.04;

// Public numbers only (from the sonar-detector README and this page).
const stats = [
  { value: 65735, label: "images in my sonar dataset" },
  { value: 9, label: "public sonar datasets combined" },
  { value: DATA.research.filter((r) => "citation" in r).length, label: "IEEE paper accepted" },
];

export default function Page() {
  return (
    <main className="relative flex min-h-dvh flex-col gap-14">
      <section id="hero" className="relative isolate flex flex-col gap-5">
        <HeroDots />
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
          <BlurFade delay={D}>
            <HeroAvatar name={DATA.name} initials={DATA.initials} />
          </BlurFade>
          <div className="flex flex-col gap-2">
            <h1 className="text-balance text-4xl font-semibold tracking-tighter sm:text-5xl">
              {DATA.name}
            </h1>
            <BlurFadeText
              delay={D * 2}
              className="text-balance text-lg text-muted-foreground sm:text-xl"
              text={DATA.tagline}
            />
            <BuildsLine items={DATA.heroBuilds} />
          </div>
        </div>
        <BlurFade delay={D * 3}>
          <p className="flex items-start gap-2.5 rounded-xl border bg-card px-4 py-3 text-[15px] leading-snug">
            <span
              aria-hidden
              className="mt-1.5 size-2 shrink-0 rounded-full bg-green-500 shadow-[0_0_0_4px_rgba(34,197,94,0.2)]"
            />
            {DATA.availability}
          </p>
        </BlurFade>
        <BlurFade delay={D * 4}>
          <ContactActions />
        </BlurFade>
        <BlurFade delay={D * 5}>
          <HeroStats stats={stats} />
        </BlurFade>
      </section>

      <NowSection />

      <section id="about" className="flex flex-col gap-3">
        <SectionTitle anchor="about">About</SectionTitle>
        <div className="flex flex-col gap-3 leading-relaxed text-muted-foreground">
          {DATA.summary.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      <section id="projects">
        <ProjectsSection />
      </section>

      <section id="work" className="flex flex-col gap-6">
        <SectionTitle anchor="work">Work experience</SectionTitle>
        <WorkSection />
      </section>

      <ResearchSection />

      <section id="education" className="flex flex-col gap-4">
        <SectionTitle anchor="education">Education</SectionTitle>
        {DATA.education.map((e) => (
          <div key={e.school} className="flex flex-col gap-0.5">
            <h3 className="font-semibold">{e.school}</h3>
            <p className="text-sm text-muted-foreground">{e.degree}</p>
            <p className="font-mono text-xs text-muted-foreground">{e.dates}</p>
          </div>
        ))}
      </section>

      <section id="skills" className="flex flex-col gap-4">
        <SectionTitle anchor="skills">Skills</SectionTitle>
        <dl className="flex flex-col gap-4">
          {DATA.skills.map((s) => (
            <div key={s.label} className="flex flex-col gap-2">
              <dt className="text-sm font-medium">{s.label}</dt>
              <dd>
                <ul className="flex flex-wrap gap-1.5">
                  {s.items.map((i) => (
                    <li
                      key={i}
                      className="rounded-lg border bg-card px-3 py-1 text-sm text-foreground"
                    >
                      {i}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="contact" className="pt-2">
        <ContactSection />
        <p className="mt-6 text-center text-xs text-muted-foreground">
          © 2026 {DATA.name} · Hattiesburg, Mississippi
        </p>
      </section>
    </main>
  );
}
