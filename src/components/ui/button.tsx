"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-lin text-white hover:bg-lin-bright shadow-[0_8px_24px_-8px_rgba(124,108,255,0.6)]",
  secondary:
    "bg-white/[0.06] text-ink hover:bg-white/[0.1] border border-white/10",
  ghost: "text-ink-2 hover:text-ink hover:bg-white/[0.05]",
  outline: "border border-white/12 text-ink hover:bg-white/[0.05]",
} as const;

const sizes = {
  sm: "h-8 px-3 text-[12px] rounded-lg gap-1.5",
  md: "h-9 px-4 text-[13px] rounded-lg gap-2",
  lg: "h-11 px-5 text-[14px] rounded-xl gap-2",
} as const;

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
}) {
  return (
    <button
      className={cn(
        "inline-flex select-none items-center justify-center font-medium tracking-tight transition-all duration-200 active:scale-[0.97] disabled:opacity-40",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
}
