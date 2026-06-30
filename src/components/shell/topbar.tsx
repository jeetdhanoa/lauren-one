"use client";

import { useRouter } from "next/navigation";
import { Icon } from "@/components/ui/icon";
import { LinOrb } from "@/components/brand/logo";

export function Topbar() {
  const router = useRouter();
  const today = new Date("2026-07-01").toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-line bg-base/70 px-7 backdrop-blur-xl">
      <button
        onClick={() => router.push("/copilot")}
        className="group flex h-10 flex-1 max-w-md items-center gap-3 rounded-xl border border-line bg-surface/80 px-3.5 text-left transition-all hover:border-line-strong hover:bg-surface-2"
      >
        <LinOrb size={20} />
        <span className="flex-1 text-[13px] text-ink-3 transition-colors group-hover:text-ink-2">
          Ask LIN anything…
        </span>
        <kbd className="hidden items-center gap-0.5 rounded-md border border-line bg-white/[0.04] px-1.5 py-0.5 text-[10px] font-medium text-ink-3 sm:flex">
          ⌘K
        </kbd>
      </button>

      <div className="ml-auto flex items-center gap-1.5">
        <span className="mr-2 hidden text-[12px] font-medium text-ink-3 md:block">{today}</span>
        <button className="grid size-9 place-items-center rounded-lg text-ink-3 transition-colors hover:bg-white/[0.05] hover:text-ink-2">
          <Icon name="Search" size={16} />
        </button>
        <button className="relative grid size-9 place-items-center rounded-lg text-ink-3 transition-colors hover:bg-white/[0.05] hover:text-ink-2">
          <Icon name="Bell" size={16} />
          <span className="absolute right-2 top-2 size-1.5 rounded-full bg-rose" />
        </button>
      </div>
    </header>
  );
}
