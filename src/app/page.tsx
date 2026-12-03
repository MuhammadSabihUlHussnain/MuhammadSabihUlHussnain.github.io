import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import ContactSection from "@/components/section/contact-section";
import { ContactActions } from "@/components/section/contact-actions";
import { SectionTitle } from "@/components/section/links";
import ProjectsSection from "@/components/section/projects-section";
import WorkSection from "@/components/section/work-section";
import { DATA } from "@/data/resume";

const D = 0.04;

export default function Page() {
  return (
    <main className="relative flex min-h-dvh flex-col gap-14">
      <section id="hero" className="flex flex-col gap-6">
        <BlurFade delay={D}>
          <Avatar className="size-20 rounded-full border bg-brand text-brand-foreground shadow-lg ring-4 ring-muted sm:size-24">
            <AvatarFallback className="bg-brand text-2xl font-semibold tracking-tight text-brand-foreground">
              {DATA.initials}
            </AvatarFallback>
          </Avatar>
        </BlurFade>
        <div className="flex flex-col gap-3">
          <h1 className="text-balance text-4xl font-semibold tracking-tighter sm:text-5xl">
            {DATA.name}
          </h1>
          <BlurFadeText
            delay={D * 2}
            className="text-lg text-muted-foreground sm:text-xl"
            text={DATA.tagline}
          />
          <BlurFade delay={D * 3}>
            <p className="flex items-start gap-2.5 rounded-xl border bg-card px-4 py-3 text-[15px] leading-snug">
              <span
                aria-hidden
                className="mt-1.5 size-2 shrink-0 rounded-full bg-green-500 shadow-[0_0_0_4px_rgba(34,197,94,0.2)]"
              />
              {DATA.availability}
            </p>
          </BlurFade>
        </div>
        <BlurFade delay={D * 4}>
          <ContactActions />
        </BlurFade>
      </section>

      <section id="about" className="flex flex-col gap-3">
        <SectionTitle>About</SectionTitle>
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
        <SectionTitle>Work experience</SectionTitle>
        <WorkSection />
      </section>

      <section id="research" className="flex flex-col gap-4">
        <SectionTitle>Research and publications</SectionTitle>
        {DATA.research.map((r) => (
          <article key={r.title} className="flex flex-col gap-3 rounded-2xl border bg-card p-5">
            <div>
              <h3 className="text-lg font-semibold tracking-tight">{r.title}</h3>
              <p className="font-mono text-xs text-muted-foreground">{r.dates}</p>
            </div>
            <div className="flex flex-col gap-2 text-sm leading-relaxed text-muted-foreground">
              {r.description.map((d) => (
                <p key={d}>{d}</p>
              ))}
            </div>
            <p className="border-l-2 border-brand/50 pl-3 text-xs leading-relaxed text-muted-foreground">
              {r.citation}
            </p>
          </article>
        ))}
      </section>

      <section id="education" className="flex flex-col gap-4">
        <SectionTitle>Education</SectionTitle>
        {DATA.education.map((e) => (
          <div key={e.school} className="flex flex-col gap-0.5">
            <h3 className="font-semibold">{e.school}</h3>
            <p className="text-sm text-muted-foreground">{e.degree}</p>
            <p className="font-mono text-xs text-muted-foreground">{e.dates}</p>
          </div>
        ))}
      </section>

      <section id="skills" className="flex flex-col gap-4">
        <SectionTitle>Skills</SectionTitle>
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
