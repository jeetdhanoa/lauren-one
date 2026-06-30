"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const toneMap = {
  lin: "from-lin to-cyan",
  emerald: "from-emerald to-cyan",
  amber: "from-amber to-rose",
  rose: "from-rose to-amber",
  neutral: "from-white/40 to-white/20",
} as const;

export function Progress({
  value,
  tone = "lin",
  className,
  height = 6,
}: {
  value: number;
  tone?: keyof typeof toneMap;
  className?: string;
  height?: number;
}) {
  return (
    <div
      className={cn("w-full overflow-hidden rounded-full bg-white/[0.06]", className)}
      style={{ height }}
    >
      <motion.div
        className={cn("h-full rounded-full bg-gradient-to-r", toneMap[tone])}
        initial={{ width: 0 }}
        whileInView={{ width: `${value}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  );
}
