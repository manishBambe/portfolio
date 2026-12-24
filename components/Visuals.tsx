import Image from "next/image";
import type { Project } from "@/lib/content";

/* The diagrams are illustrations of each architecture, not live data. */

const nodes = [
  [200, 130], [70, 55], [200, 38], [330, 55], [60, 190], [165, 225], [265, 220], [345, 180],
];

function Network() {
  return (
    <svg viewBox="0 0 400 270" className="size-full" role="img" aria-label="Illustration: a poller checking seven routers">
      {nodes.slice(1).map(([x, y], i) => (
        <g key={i}>
          <line x1="200" y1="130" x2={x} y2={y} className="stroke-line" strokeWidth="1.5" />
          <line x1="200" y1="130" x2={x} y2={y} className="packet stroke-accent" strokeWidth="2.5" style={{ animationDelay: `${i * -0.35}s` }} />
          <circle cx={x} cy={y} r="17" className={`fill-surface ${i === 3 ? "down" : "stroke-accent2"}`} strokeWidth="1.5" />
          <text x={x} y={y + 4} textAnchor="middle" className="fill-ink font-mono text-[11px]">R{i + 1}</text>
        </g>
      ))}
      <circle cx="200" cy="130" r="30" className="fill-surface stroke-accent" strokeWidth="2" />
      <text x="200" y="134" textAnchor="middle" className="fill-accent font-mono text-[11px]">POLLER</text>
      <text x="200" y="262" textAnchor="middle" className="fill-muted font-mono text-[10px]">SNMPv3 · every 30s · down / recovery alerts</text>
    </svg>
  );
}

function Rag() {
  const box = (x: number, y: number, w: number, label: string, tone = "stroke-line") => (
    <g>
      <rect x={x} y={y} width={w} height="36" rx="9" className={`fill-surface ${tone}`} strokeWidth="1.5" />
      <text x={x + w / 2} y={y + 22} textAnchor="middle" className="fill-ink font-mono text-[11px]">{label}</text>
    </g>
  );
  const paths = ["M200 46V66", "M200 102C200 120 105 110 105 134", "M200 102C200 120 295 110 295 134", "M105 170C105 190 200 180 200 200", "M295 170C295 190 200 180 200 200", "M200 236V252"];
  return (
    <svg viewBox="0 0 400 295" className="size-full" role="img" aria-label="Illustration: hybrid retrieval pipeline">
      {paths.map((d, i) => (
        <g key={d} fill="none">
          <path d={d} className="stroke-line" strokeWidth="1.5" />
          <path d={d} className="packet stroke-accent2" strokeWidth="2.5" style={{ animationDelay: `${i * -0.3}s` }} />
        </g>
      ))}
      {box(130, 10, 140, "Financial PDFs")}
      {box(130, 66, 140, "Layout parser")}
      {box(40, 134, 130, "FAISS · dense")}
      {box(230, 134, 130, "BM25 · lexical")}
      {box(120, 200, 160, "Rank fusion (RRF)", "stroke-accent2")}
      {box(130, 252, 140, "Cited answer", "stroke-accent")}
    </svg>
  );
}

function Recall() {
  const bars = [
    { label: "Threshold 0.50", value: 35, tone: "bg-muted/50" },
    { label: "Threshold 0.35", value: 57, tone: "bg-linear-to-r from-accent to-accent2" },
  ];
  return (
    <div className="flex size-full flex-col justify-center gap-6 p-6 font-mono sm:p-10">
      <p className="text-xs text-muted">Defaulter recall, from the project report</p>
      {bars.map((b) => (
        <div key={b.label}>
          <p className="mb-2 flex justify-between text-xs"><span>{b.label}</span><span>{b.value}%</span></p>
          <div className="h-4 overflow-hidden rounded-full bg-line">
            <div className={`grow-bar h-full rounded-full ${b.tone}`} style={{ width: `${b.value}%` }} />
          </div>
        </div>
      ))}
      <p className="text-gradient text-4xl font-semibold">0.854 <span className="text-sm">ROC-AUC · XGBoost</span></p>
    </div>
  );
}

export function Visual({ project }: { project: Project }) {
  if (project.image) {
    return (
      <div className="flex size-full flex-col overflow-hidden rounded-xl border border-line bg-white">
        <div aria-hidden className="flex items-center gap-1.5 bg-surface px-3 py-2">
          <span className="size-2.5 rounded-full bg-red-400/80" />
          <span className="size-2.5 rounded-full bg-amber-300/80" />
          <span className="size-2.5 rounded-full bg-accent/80" />
          <span className="ml-2 truncate font-mono text-[11px] text-muted">{project.live?.replace("https://", "")}</span>
        </div>
        <div className="relative aspect-[16/10] lg:aspect-auto lg:flex-1">
          <Image src={project.image.src} alt={project.image.alt} fill sizes="(min-width: 1024px) 540px, 100vw" className="object-cover object-top" />
        </div>
      </div>
    );
  }
  return project.slug === "scada-network-monitor" ? <Network /> : project.slug === "finsight" ? <Rag /> : <Recall />;
}
