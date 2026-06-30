import { cn } from "@/lib/utils";

/** The LIN orb — an animated intelligence mark used across the product. */
export function LinOrb({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <span
      className={cn("relative inline-grid place-items-center", className)}
      style={{ width: size, height: size }}
    >
      <span
        className="absolute inset-0 rounded-[36%] opacity-90 blur-[2px]"
        style={{
          background:
            "conic-gradient(from 140deg, #9b8cff, #7c6cff, #34d6f0, #7c6cff, #9b8cff)",
        }}
      />
      <span className="absolute inset-[2px] rounded-[34%] bg-base" />
      <span
        className="absolute inset-[5px] rounded-[30%]"
        style={{
          background:
            "radial-gradient(circle at 35% 30%, #b8acff, #7c6cff 55%, #5b4ed6)",
          boxShadow: "0 0 14px rgba(124,108,255,0.7)",
        }}
      />
      <span className="absolute inset-[5px] rounded-[30%] bg-[radial-gradient(circle_at_70%_75%,rgba(52,214,240,0.6),transparent_55%)]" />
    </span>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <LinOrb size={26} />
      <div className="flex items-baseline gap-1.5">
        <span className="text-[15px] font-semibold tracking-tight text-ink">Lauren</span>
        <span className="text-[15px] font-semibold tracking-tight text-gradient-lin">ONE</span>
      </div>
    </div>
  );
}
