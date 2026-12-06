import type { MotifKind } from "@/lib/products";
import { cn } from "@/lib/cn";

/**
 * Generative, monochrome visual identities for each product.
 * Pure SVG + CSS animation: no images to load, crisp at every size,
 * deterministic (no hydration mismatch), and paused for reduced motion.
 */

const W = 800;
const H = 600;

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const r2 = (n: number) => Math.round(n * 100) / 100;

function Network() {
  // Nubra — providers clustered around neighbourhood hubs, linked to requests.
  const rand = rng(11);
  const hubs = [
    { x: 250, y: 210 },
    { x: 560, y: 260 },
    { x: 400, y: 440 },
  ];
  const nodes = hubs.flatMap((h, hi) =>
    Array.from({ length: 11 }, () => {
      const a = rand() * Math.PI * 2;
      const d = 50 + rand() * 150;
      return { x: r2(h.x + Math.cos(a) * d), y: r2(h.y + Math.sin(a) * d * 0.8), big: rand() > 0.8, hub: hi };
    }),
  );
  return (
    <g>
      {hubs.map((a, i) => {
        const b = hubs[(i + 1) % hubs.length];
        return <line key={`hh${i}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="white" strokeOpacity={0.35} className="motif-flow" />;
      })}
      {nodes.map((n, i) => (
        <line key={`l${i}`} x1={n.x} y1={n.y} x2={hubs[n.hub].x} y2={hubs[n.hub].y} stroke="white" strokeOpacity={0.16} />
      ))}
      {nodes.map((n, i) => (
        <circle key={`n${i}`} cx={n.x} cy={n.y} r={n.big ? 4 : 2.2} fill="white" fillOpacity={n.big ? 1 : 0.6} />
      ))}
      {hubs.map((h, i) => (
        <g key={`h${i}`}>
          <circle cx={h.x} cy={h.y} r={22} fill="none" stroke="white" strokeOpacity={0.5} className="motif-pulse" style={{ animationDelay: `${i * 1.1}s` }} />
          <circle cx={h.x} cy={h.y} r={7} fill="white" />
        </g>
      ))}
    </g>
  );
}

function Graph() {
  // Batly — a Life Graph: concentric orbits of context around a person.
  const rings = [70, 130, 195, 260];
  const rand = rng(7);
  return (
    <g transform={`translate(${W / 2} ${H / 2})`}>
      {rings.map((r, i) => (
        <circle key={r} r={r} fill="none" stroke="white" strokeOpacity={r2(0.12 + i * 0.03)} strokeDasharray={i % 2 ? "2 6" : undefined} />
      ))}
      {rings.map((r, ri) => {
        const count = 3 + ri * 2;
        const offset = rand() * Math.PI;
        return (
          <g key={`o${r}`} className={ri % 2 ? "motif-spin-rev" : "motif-spin"}>
            <circle r={r} fill="none" stroke="transparent" />
            {Array.from({ length: count }, (_, i) => {
              const a = offset + (i / count) * Math.PI * 2;
              const x = r2(Math.cos(a) * r);
              const y = r2(Math.sin(a) * r);
              return (
                <g key={i}>
                  <line x1={0} y1={0} x2={x} y2={y} stroke="white" strokeOpacity={0.06} />
                  <circle cx={x} cy={y} r={ri === 0 ? 5 : 3} fill="white" fillOpacity={r2(1 - ri * 0.18)} />
                </g>
              );
            })}
          </g>
        );
      })}
      <circle r={14} fill="white" />
      <circle r={30} fill="none" stroke="white" strokeOpacity={0.6} className="motif-pulse" />
    </g>
  );
}

function Steps() {
  // Kaizen — small, continuous improvements.
  const count = 14;
  const stepW = 40;
  const x0 = (W - count * stepW) / 2;
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const h = 30 + i * 22;
        return (
          <g key={i} className="motif-rise" style={{ animationDelay: `${i * 0.12}s` }}>
            <rect
              x={x0 + i * stepW + 6}
              y={H - 180 - h}
              width={stepW - 12}
              height={h}
              fill="white"
              fillOpacity={r2(0.05 + (i / count) * 0.85)}
            />
          </g>
        );
      })}
      <path
        d={`M${x0} ${H - 220} ${Array.from({ length: count }, (_, i) => `L${x0 + i * stepW + stepW / 2} ${H - 180 - (30 + i * 22) - 18}`).join(" ")}`}
        fill="none"
        stroke="white"
        strokeOpacity={0.5}
        className="motif-flow"
      />
      <line x1={60} x2={W - 60} y1={H - 180} y2={H - 180} stroke="white" strokeOpacity={0.3} />
    </g>
  );
}

function Exchange() {
  // Borexis — agents on one side, freelancers on the other, work flowing between.
  const left = Array.from({ length: 9 }, (_, i) => ({ x: 170, y: 90 + i * 52 }));
  const right = Array.from({ length: 9 }, (_, i) => ({ x: 630, y: 90 + i * 52 }));
  const rand = rng(23);
  const links = Array.from({ length: 16 }, () => [Math.floor(rand() * 9), Math.floor(rand() * 9)] as const);
  return (
    <g>
      {links.map(([a, b], i) => {
        const p = left[a];
        const q = right[b];
        return (
          <path
            key={i}
            d={`M${p.x} ${p.y} C${400} ${p.y}, ${400} ${q.y}, ${q.x} ${q.y}`}
            fill="none"
            stroke="white"
            strokeOpacity={0.25}
            className={i % 3 === 0 ? "motif-flow" : undefined}
          />
        );
      })}
      {left.map((p, i) => (
        <rect key={`a${i}`} x={p.x - 7} y={p.y - 7} width={14} height={14} fill="white" />
      ))}
      {right.map((p, i) => (
        <circle key={`b${i}`} cx={p.x} cy={p.y} r={7} fill="none" stroke="white" strokeWidth={1.5} />
      ))}
      <line x1={400} x2={400} y1={60} y2={540} stroke="white" strokeOpacity={0.1} strokeDasharray="2 6" />
    </g>
  );
}

function Meter() {
  // Batmeter — usage bars climbing toward a cap.
  const count = 22;
  const rand = rng(5);
  const bw = 22;
  const x0 = (W - count * (bw + 8)) / 2;
  const cap = 190;
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const h = r2(60 + rand() * 180 + i * 6);
        const over = H - 120 - h < cap;
        const hh = over ? H - 120 - cap : h;
        return (
          <rect
            key={i}
            x={x0 + i * (bw + 8)}
            y={H - 120 - hh}
            width={bw}
            height={hh}
            fill="white"
            fillOpacity={over ? 0.9 : r2(0.15 + (i / count) * 0.4)}
            className="motif-rise"
            style={{ animationDelay: `${i * 0.08}s` }}
          />
        );
      })}
      <line x1={60} x2={W - 60} y1={cap} y2={cap} stroke="white" strokeOpacity={0.7} strokeDasharray="6 6" className="motif-flow" />
      <line x1={60} x2={W - 60} y1={H - 120} y2={H - 120} stroke="white" strokeOpacity={0.3} />
    </g>
  );
}

function Dialogue() {
  // LWBat — a conversation, with corrections written between the lines.
  const rand = rng(9);
  const rows = Array.from({ length: 7 }, (_, i) => ({
    y: 110 + i * 62,
    w: r2(220 + rand() * 300),
    right: i % 2 === 1,
  }));
  return (
    <g>
      {rows.map((r, i) => {
        const x = r.right ? W - 90 - r.w : 90;
        return (
          <g key={i} className="motif-pulse" style={{ animationDelay: `${i * 0.5}s`, animationDuration: "6s" }}>
            <rect x={x} y={r.y} width={r.w} height={14} rx={7} fill="white" fillOpacity={r.right ? 0.85 : 0.25} />
            {!r.right && (
              <path
                d={`M${x + 20} ${r.y + 32} q 30 -10 60 0 t 60 0`}
                fill="none"
                stroke="white"
                strokeOpacity={0.7}
                strokeWidth={2}
              />
            )}
          </g>
        );
      })}
    </g>
  );
}

const motifs: Record<MotifKind, () => React.JSX.Element> = {
  network: Network,
  graph: Graph,
  steps: Steps,
  exchange: Exchange,
  meter: Meter,
  dialogue: Dialogue,
};

export function ProductMotif({ kind, className }: { kind: MotifKind; className?: string }) {
  const Motif = motifs[kind];
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      className={cn("block h-full w-full", className)}
      aria-hidden
    >
      <Motif />
    </svg>
  );
}
