"use client";

import { useState } from "react";
import type { Daily } from "@/lib/admin/data";

const fmt = new Intl.NumberFormat("en");
const dayLabel = (d: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(`${d}T00:00:00Z`));

/**
 * Daily page views — single series, so one ink and no legend.
 * Thin bars with rounded data-ends on the baseline, recessive grid,
 * per-bar hover tooltip with views and unique visitors.
 */
export function VisitsChart({ data }: { data: Daily[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 720;
  const H = 220;
  const pad = { t: 12, r: 8, b: 26, l: 36 };
  const max = Math.max(4, ...data.map((d) => d.views));
  const nice = Math.ceil(max / 4) * 4;
  const plotW = W - pad.l - pad.r;
  const plotH = H - pad.t - pad.b;
  const slot = plotW / Math.max(data.length, 1);
  const barW = Math.max(3, Math.min(16, slot - 2));
  const y = (v: number) => pad.t + plotH - (v / nice) * plotH;
  const ticks = [0, nice / 4, nice / 2, (3 * nice) / 4, nice];
  const total = data.reduce((s, d) => s + d.views, 0);

  const h = hover !== null ? data[hover] : null;

  return (
    <figure className="relative">
      <figcaption className="sr-only">
        Page views per day for the last {data.length} days, {fmt.format(total)} in total.
      </figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Daily page views">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke="white" strokeOpacity={t === 0 ? 0.25 : 0.07} />
            <text x={pad.l - 8} y={y(t)} dy="0.32em" textAnchor="end" className="fill-[#929292] text-[10px] tabular-nums">
              {fmt.format(t)}
            </text>
          </g>
        ))}
        {data.map((d, i) => {
          const x = pad.l + i * slot + (slot - barW) / 2;
          const top = y(d.views);
          const hgt = Math.max(0, pad.t + plotH - top);
          const r = Math.min(4, barW / 2, hgt);
          const path =
            hgt > 0
              ? `M${x},${pad.t + plotH} V${top + r} Q${x},${top} ${x + r},${top} H${x + barW - r} Q${x + barW},${top} ${x + barW},${top + r} V${pad.t + plotH} Z`
              : "";
          return (
            <g key={d.day}>
              {path && <path d={path} fill="white" fillOpacity={hover === null || hover === i ? 0.9 : 0.35} />}
              {/* Hit target taller and wider than the mark */}
              <rect
                x={pad.l + i * slot}
                y={pad.t}
                width={slot}
                height={plotH}
                fill="transparent"
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
              />
            </g>
          );
        })}
        {[0, Math.floor((data.length - 1) / 2), data.length - 1].filter((i, k, a) => data[i] && a.indexOf(i) === k).map((i) => (
          <text
            key={i}
            x={pad.l + i * slot + slot / 2}
            y={H - 6}
            textAnchor={i === 0 ? "start" : i === data.length - 1 ? "end" : "middle"}
            className="fill-[#929292] text-[10px]"
          >
            {dayLabel(data[i].day)}
          </text>
        ))}
      </svg>
      {h && hover !== null && (
        <div
          className="pointer-events-none absolute top-0 -translate-x-1/2 rounded-md border border-line-strong bg-black px-3 py-2 text-[12px] shadow-lg"
          style={{ left: `${((pad.l + hover * slot + slot / 2) / W) * 100}%` }}
        >
          <p className="text-muted">{dayLabel(h.day)}</p>
          <p className="mt-1 tabular-nums">
            <span className="font-medium">{fmt.format(h.views)}</span> views ·{" "}
            <span className="font-medium">{fmt.format(h.visitors)}</span> visitors
          </p>
        </div>
      )}
    </figure>
  );
}
