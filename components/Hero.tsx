import Image from "next/image";
import { roles, site, stats } from "@/lib/content";
import { QuickView } from "./QuickView";
import { CountUp, ParticleField, Scramble, Tilt, Typewriter } from "./fx";

const chips = [
  { label: "React", pos: "left-0 top-[18%]", delay: "0s" },
  { label: "Python", pos: "right-0 top-[30%]", delay: "-2s" },
  { label: "TypeScript", pos: "left-0 bottom-[36%] sm:bottom-[24%]", delay: "-4s" },
  { label: "RAG · ML", pos: "right-0 bottom-[30%] sm:bottom-[12%]", delay: "-1s" },
];

function PhotoCard() {
  return (
    <div className="relative mx-auto w-full max-w-[290px] px-3 sm:max-w-[420px] sm:px-8">
      <div aria-hidden className="orbit absolute left-1/2 top-1/2 aspect-square w-[105%] rounded-full border border-dashed border-accent2/25">
        <span className="absolute -top-1.5 left-1/2 size-3 rounded-full bg-accent shadow-[0_0_20px_4px] shadow-accent/60" />
      </div>
      <Tilt>
        <div className="relative aspect-[4/5] [transform-style:preserve-3d]">
          {/* frame */}
          <div className="beam absolute inset-x-0 bottom-0 top-[9%] rounded-[2rem] p-px">
            <div className="relative size-full overflow-hidden rounded-[calc(2rem-1px)] bg-surface">
              <Image src="/me.jpg" alt="" fill sizes="420px" className="scale-110 object-cover opacity-25 blur-[3px] saturate-50" />
              <div className="absolute inset-0 bg-linear-to-b from-accent2/20 via-transparent to-accent/25" />
              <div className="grid-lines absolute inset-0" />
              <div className="scan absolute inset-x-0 h-24" />
            </div>
          </div>
          {/* cut-out that breaks out of the frame */}
          <div className="absolute inset-x-0 bottom-[3%] top-0 overflow-hidden rounded-b-[2rem] [transform:translateZ(55px)]">
            <Image
              src="/me-cutout.webp"
              alt={`Portrait of ${site.name}`}
              fill
              priority
              sizes="420px"
              className="object-contain object-bottom drop-shadow-[0_10px_35px_rgb(0_0_0/0.65)]"
            />
          </div>
          <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-bg/70 px-4 py-3 font-mono backdrop-blur-md [transform:translateZ(80px)]">
            <p className="text-sm font-semibold">{site.name}</p>
            <p className="text-[10px] text-muted sm:text-xs">BIT Durg · CSE (Data Science) · ’27</p>
          </div>
        </div>
      </Tilt>
      {chips.map((c) => (
        <span
          key={c.label}
          aria-hidden
          style={{ animationDelay: c.delay }}
          className={`float absolute ${c.pos} rounded-full border border-line bg-surface/85 px-3 py-1.5 font-mono text-xs shadow-xl backdrop-blur`}
        >
          <span className="mr-1.5 text-accent">●</span>
          {c.label}
        </span>
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <div id="top" className="relative overflow-hidden">
      <div aria-hidden className="grid-bg absolute inset-0" />
      <div aria-hidden className="aurora absolute -top-40 left-[10%] size-[34rem] rounded-full bg-accent/15 blur-[130px]" />
      <div aria-hidden className="aurora absolute top-10 right-[-10%] size-[30rem] rounded-full bg-accent2/15 blur-[130px] [animation-delay:-8s]" />
      <ParticleField />
      <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-24 sm:pt-32">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
          <div className="order-2 text-center lg:order-1 lg:text-left">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/5 px-3 py-1 font-mono text-xs text-accent">
              <span className="relative flex size-2">
                <span className="absolute size-full animate-ping rounded-full bg-accent/70" />
                <span className="size-2 rounded-full bg-accent" />
              </span>
              Open to SDE internships
            </p>
            <h1 aria-label={site.name} className="text-[clamp(2.5rem,11.5vw,5.5rem)] font-bold leading-[0.98] tracking-tighter">
              <Scramble text="Manish" className="block whitespace-nowrap" />
              <Scramble text="Bambeshwar" className="text-gradient block whitespace-nowrap" />
            </h1>
            <p className="mt-5 min-h-8 font-mono text-base text-ink/90 sm:text-xl">
              <span aria-hidden className="text-accent">&gt; </span>
              <Typewriter words={roles} />
            </p>
            <p className="mx-auto mt-4 max-w-xl text-muted lg:mx-0">{site.summary}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <a href="#projects" className="shine rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-bg transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/40">
                View projects →
              </a>
              <QuickView />
              <a href={site.resume} download className="rounded-xl border border-line bg-surface/80 px-6 py-3 text-sm font-semibold backdrop-blur transition hover:-translate-y-0.5 hover:border-accent2/60">
                Download resume
              </a>
              <a href={site.github} target="_blank" rel="noopener noreferrer" className="px-2 py-3 text-sm text-muted hover:text-ink">GitHub ↗</a>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="px-2 py-3 text-sm text-muted hover:text-ink">LinkedIn ↗</a>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <PhotoCard />
          </div>
        </div>
        <dl className="mt-14 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end rounded-2xl border border-line bg-surface/70 p-5 backdrop-blur transition hover:-translate-y-1 hover:border-accent/40">
              <dt className="mt-1 text-sm text-muted">{s.label}</dt>
              <dd className="text-gradient font-mono text-3xl font-semibold">
                {s.count ? <CountUp to={s.count} prefix={s.prefix} suffix={s.suffix} /> : s.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
