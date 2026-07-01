"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { CountUp } from "./count-up";

export function ScoreRing({
  value,
  size = 120,
  stroke = 9,
  label,
  sublabel,
  tone,
  className,
}: {
  value: number;
  size?: number;
  stroke?: number;
  label?: string;
  sublabel?: string;
  tone?: "lin" | "emerald" | "amber" | "rose";
  className?: string;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const auto =
    value >= 75 ? "emerald" : value >= 50 ? "amber" : "rose";
  const resolved = tone ?? auto;
  const colorMap = {
    lin: "#7c6cff",
    emerald: "#34d399",
    amber: "#fbbf24",
    rose: "#fb7185",
  } as const;
  const color = colorMap[resolved];

  return (
    <div
      className={cn("relative grid place-items-center", className)}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="rgba(255,255,255,0.07)"
          strokeWidth={stroke}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          whileInView={{ strokeDashoffset: c - (value / 100) * c }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          style={{ filter: `drop-shadow(0 0 8px ${color}88)` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="tnum text-[28px] font-semibold leading-none tracking-tight text-ink">
          {label !== undefined ? label : <CountUp value={value} duration={1.4} />}
        </span>
        {sublabel && (
          <span className="mt-1 text-[10px] uppercase tracking-[0.14em] text-ink-3">
            {sublabel}
          </span>
        )}
      </div>
    </div>
  );
}
