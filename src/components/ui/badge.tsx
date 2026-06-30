import * as React from "react";
import { cn } from "@/lib/utils";

const tones = {
  neutral: "bg-white/[0.04] text-ink-2 border-white/8",
  lin: "bg-lin/12 text-lin-bright border-lin/25",
  cyan: "bg-cyan/10 text-cyan border-cyan/25",
  emerald: "bg-emerald/10 text-emerald border-emerald/25",
  amber: "bg-amber/10 text-amber border-amber/25",
  rose: "bg-rose/10 text-rose border-rose/25",
  blue: "bg-blue/10 text-blue border-blue/25",
} as const;

export type BadgeTone = keyof typeof tones;

export function Badge({
  tone = "neutral",
  className,
  dot,
  children,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { tone?: BadgeTone; dot?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium tracking-tight",
        tones[tone],
        className
      )}
      {...props}
    >
      {dot && <span className="size-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}
