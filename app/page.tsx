import { Archive } from "@/components/Archive";
import { About } from "@/components/About";
import { CopyEmail } from "@/components/Contact";
import { Timeline } from "@/components/Experience";
import { SkillSphere } from "@/components/SkillSphere";
import { CursorGlow } from "@/components/fx";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ProjectGrid } from "@/components/Projects";
import { Section, Tags } from "@/components/Section";
import { Reveal, ScrollProgress, SpotlightCard } from "@/components/ui";
import { achievements, education, site, skills } from "@/lib/content";

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-bg">
        Skip to content
      </a>
      <ScrollProgress />
      <CursorGlow />
      <div aria-hidden className="boot">
        <p>&gt; booting manish.dev</p>
        <span />
      </div>
      <Header />
      <main id="main">
        <Hero />

        <div aria-hidden className="marquee border-y border-line bg-surface/40 py-4">
          <div className="marquee-track">
            {[0, 1].map((copy) =>
              skills.flatMap((g) => g.items).map((item) => (
                <span key={copy + item} className="px-6 font-mono text-sm text-muted">
                  <span className="mr-3 text-accent">✦</span>
                  {item}
                </span>
              )),
            )}
          </div>
        </div>

        <Section id="about" title="About me">
          <About />
        </Section>

        <Section id="experience" title="Experience" intro="Government tech, large public events and student leadership.">
          <Timeline />
          <h3 className="mb-5 mt-16 text-xl font-semibold">Education</h3>
          <ul className="divide-y divide-line rounded-2xl border border-line bg-surface/70">
            {education.map((e) => (
              <li key={e.school} className="flex flex-col gap-1 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-medium">{e.school}</p>
                  <p className="text-sm text-muted">{e.detail}</p>
                </div>
                <p className="shrink-0 font-mono text-xs text-muted">{e.period}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="projects" title="Featured projects" intro="Four projects that show how I work across full-stack, AI and systems.">
          <ProjectGrid />
          <h3 className="mb-2 mt-20 text-xl font-semibold">All work</h3>
          <p className="mb-6 text-sm text-muted">Every project and government build in one list.</p>
          <Reveal>
            <Archive />
          </Reveal>
        </Section>

        <Section id="skills" title="Skills" intro="Tools I've used in the work and projects on this page.">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <Reveal>
              <SkillSphere />
              <p aria-hidden className="mt-2 text-center font-mono text-xs text-muted">drag to spin</p>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {skills.map((s, i) => (
                <Reveal key={s.group} delay={(i % 2) * 0.08}>
                  <SpotlightCard className="h-full p-5">
                    <h3 className="mb-4 font-mono text-sm text-accent">{s.group}</h3>
                    <Tags items={s.items} />
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>
        </Section>

        <Section id="achievements" title="Achievements & leadership">
          <div className="grid gap-4 md:grid-cols-3">
            {achievements.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.08}>
                <SpotlightCard className="h-full p-6">
                  <h3 className="text-gradient text-xl font-semibold">{a.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{a.text}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="contact" title="Let's talk">
          <Reveal className="beam-bg rounded-3xl border border-line p-7 sm:p-12">
            <p className="max-w-2xl text-lg text-muted">
              I&apos;m looking for SDE internship and software developer opportunities. If you have a role or a problem worth solving, email me.
            </p>
            <a href={`mailto:${site.email}`} className="mt-6 block break-all font-mono text-[15px] min-[420px]:text-xl text-accent hover:underline sm:text-3xl">{site.email}</a>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${site.email}`} className="rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-bg">Send email</a>
              <CopyEmail />
              {[["LinkedIn", site.linkedin], ["GitHub", site.github]].map(([label, href]) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-line px-5 py-3 text-sm font-semibold hover:border-accent2/50">
                  {label} ↗
                </a>
              ))}
              <a href={site.resume} download className="rounded-xl border border-line px-5 py-3 text-sm font-semibold hover:border-accent2/50">Resume (PDF)</a>
            </div>
          </Reveal>
        </Section>
      </main>
      <footer className="border-t border-line pb-28 pt-8 text-center lg:pb-8 font-mono text-xs text-muted">
        © {new Date().getFullYear()} {site.name} · {site.location}
      </footer>
    </>
  );
}
