"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Wraps a surface so a soft radial highlight tracks the cursor on hover.
 * Purely decorative; disabled for touch (no hover) via pointer events.
 */
export function Spotlight({
  children,
  className,
  color = "rgba(124,108,255,0.14)",
  size = 380,
}: {
  children: React.ReactNode;
  className?: string;
  color?: string;
  size?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: -1, y: -1 });
  const [active, setActive] = useState(false);

  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        if (e.pointerType === "touch") return;
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
      }}
      onPointerEnter={(e) => e.pointerType !== "touch" && setActive(true)}
      onPointerLeave={() => setActive(false)}
      className={cn("relative", className)}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: active ? 1 : 0,
          background: `radial-gradient(${size}px circle at ${pos.x}px ${pos.y}px, ${color}, transparent 70%)`,
        }}
      />
      <div className="relative z-[1] h-full rounded-[inherit]">{children}</div>
    </div>
  );
}
