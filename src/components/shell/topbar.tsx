"use client";

import { Icon } from "@/components/ui/icon";
import { LinOrb } from "@/components/brand/logo";
import { useToast } from "./toast";

export function Topbar({
  onMenu,
  onCommand,
}: {
  onMenu?: () => void;
  onCommand?: () => void;
}) {
  const { toast } = useToast();
  const today = new Date("2026-07-01").toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-2.5 border-b border-line bg-base/70 px-4 backdrop-blur-xl sm:gap-4 lg:px-7">
      <button
        onClick={onMenu}
        aria-label="Open menu"
        className="grid size-10 shrink-0 place-items-center rounded-lg text-ink-2 transition-colors hover:bg-white/[0.06] hover:text-ink lg:hidden"
      >
        <Icon name="Menu" size={20} />
      </button>

      <button
        onClick={onCommand}
        className="group flex h-10 flex-1 max-w-md items-center gap-3 rounded-xl border border-line bg-surface/80 px-3.5 text-left transition-all hover:border-line-strong hover:bg-surface-2"
      >
        <LinOrb size={20} />
        <span className="flex-1 truncate text-[13px] text-ink-3 transition-colors group-hover:text-ink-2">
          Ask LIN anything…
        </span>
        <kbd className="hidden items-center gap-0.5 rounded-md border border-line bg-white/[0.04] px-1.5 py-0.5 text-[10px] font-medium text-ink-3 sm:flex">
          ⌘K
        </kbd>
      </button>

      <div className="ml-auto flex shrink-0 items-center gap-1.5">
        <span className="mr-2 hidden text-[12px] font-medium text-ink-3 md:block">{today}</span>
        <button
          onClick={() =>
            toast({
              title: "You're all caught up",
              description: "LIN is monitoring 6 accounts and will surface what needs you.",
              tone: "lin",
            })
          }
          aria-label="Notifications"
          className="relative grid size-9 place-items-center rounded-lg text-ink-3 transition-colors hover:bg-white/[0.05] hover:text-ink-2"
        >
          <Icon name="Bell" size={16} />
          <span className="absolute right-2 top-2 size-1.5 rounded-full bg-rose" />
        </button>
      </div>
    </header>
  );
}
