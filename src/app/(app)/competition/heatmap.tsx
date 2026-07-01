"use client";

import { motion } from "framer-motion";
import { heatmap } from "@/lib/data/competitors";

/**
 * Interpolate a win-rate value (≈40 low → ≈80 high) onto a
 * rose → amber → emerald ramp. Higher = greener = we win more.
 */
function rampColor(value: number) {
  // Normalize against the realistic 40–80 band, clamped.
  const t = Math.max(0, Math.min(1, (value - 42) / (80 - 42)));

  // Three brand anchors as RGB.
  const rose = [251, 113, 133]; // #fb7185
  const amber = [251, 191, 36]; // #fbbf24
  const emerald = [52, 211, 153]; // #34d399

  const lerp = (a: number[], b: number[], k: number) =>
    a.map((c, i) => Math.round(c + (b[i] - c) * k));

  const rgb = t < 0.5 ? lerp(rose, amber, t / 0.5) : lerp(emerald, amber, (1 - t) / 0.5);
  return rgb as [number, number, number];
}

function cellStyle(value: number) {
  const [r, g, b] = rampColor(value);
  const t = Math.max(0, Math.min(1, (value - 42) / (80 - 42)));
  // Fill opacity scales with confidence so the grid reads as a gradient.
  const alpha = 0.14 + t * 0.32;
  return {
    background: `linear-gradient(145deg, rgba(${r},${g},${b},${alpha + 0.06}), rgba(${r},${g},${b},${alpha - 0.04}))`,
    borderColor: `rgba(${r},${g},${b},${0.22 + t * 0.28})`,
    color: `rgb(${Math.min(255, r + 70)},${Math.min(255, g + 70)},${Math.min(255, b + 70)})`,
  };
}

export function Heatmap() {
  const { verticals, competitors, data } = heatmap;

  return (
    <div className="overflow-x-auto no-scrollbar">
      <div className="min-w-[560px] lg:min-w-[640px]">
        {/* Column headers */}
        <div
          className="grid items-end gap-1.5 pb-2"
          style={{ gridTemplateColumns: `132px repeat(${competitors.length}, minmax(0, 1fr))` }}
        >
          <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-4">
            vs. Competitor
          </div>
          {competitors.map((c) => (
            <div
              key={c}
              className="text-center text-[12px] font-semibold tracking-tight text-ink-2"
            >
              {c}
            </div>
          ))}
        </div>

        {/* Rows */}
        <div className="flex flex-col gap-1.5">
          {verticals.map((vertical, rowIdx) => (
            <div
              key={vertical}
              className="grid items-center gap-1.5"
              style={{ gridTemplateColumns: `132px repeat(${competitors.length}, minmax(0, 1fr))` }}
            >
              <div className="pr-2 text-[12.5px] font-medium tracking-tight text-ink-2">
                {vertical}
              </div>
              {data[rowIdx].map((value, colIdx) => (
                <motion.div
                  key={`${vertical}-${competitors[colIdx]}`}
                  initial={{ opacity: 0, scale: 0.92 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.45,
                    delay: (rowIdx * competitors.length + colIdx) * 0.018,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ scale: 1.04, y: -1 }}
                  style={cellStyle(value)}
                  className="group relative flex h-[52px] items-center justify-center rounded-xl border tabular-nums"
                  title={`${vertical} vs ${competitors[colIdx]} — we win ${value}%`}
                >
                  <span className="text-[15px] font-semibold tracking-tight">{value}</span>
                  <span className="absolute bottom-1 right-1.5 text-[8.5px] font-medium opacity-0 transition-opacity duration-200 group-hover:opacity-70">
                    win
                  </span>
                </motion.div>
              ))}
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <span className="text-[11px] text-ink-4">Cell = Lauren win rate in segment</span>
          <div className="flex items-center gap-2.5">
            <span className="text-[11px] text-rose">Losing</span>
            <div
              className="h-2 w-32 rounded-full"
              style={{
                background:
                  "linear-gradient(90deg, rgba(251,113,133,0.7), rgba(251,191,36,0.7), rgba(52,211,153,0.85))",
              }}
            />
            <span className="text-[11px] text-emerald">Winning</span>
          </div>
        </div>
      </div>
    </div>
  );
}
