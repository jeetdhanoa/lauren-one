"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { nav } from "@/lib/nav";
import { Icon } from "@/components/ui/icon";
import { Wordmark } from "@/components/brand/logo";
import { Avatar } from "@/components/ui/avatar";
import { user, pulse } from "@/lib/data/home";
import { cn } from "@/lib/utils";

export function Sidebar({
  open = false,
  onClose,
}: {
  open?: boolean;
  onClose?: () => void;
}) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-50 flex w-[252px] flex-col border-r border-line bg-surface/95 backdrop-blur-xl transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
        "lg:z-40 lg:translate-x-0 lg:bg-surface/60",
        open ? "translate-x-0 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)]" : "-translate-x-full"
      )}
    >
      {/* Brand */}
      <div className="flex items-start justify-between px-5 pb-5 pt-6">
        <div>
          <Link href="/home" className="block">
            <Wordmark />
          </Link>
          <p className="mt-2.5 pl-[2px] text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink-3">
            Powered by LIN
          </p>
        </div>
        <button
          onClick={onClose}
          aria-label="Close menu"
          className="grid size-9 place-items-center rounded-lg text-ink-3 transition-colors hover:bg-white/[0.06] hover:text-ink-2 lg:hidden"
        >
          <Icon name="X" size={18} />
        </button>
      </div>

      <div className="mx-5 divider" />

      {/* Nav */}
      <nav className="flex-1 space-y-1 px-3 py-5">
        {nav.map((item) => {
          const active = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                "group relative flex items-center gap-3 rounded-xl px-3 py-3 text-[13.5px] font-medium transition-colors lg:py-2.5",
                active ? "text-ink" : "text-ink-3 hover:text-ink-2"
              )}
            >
              {active && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 rounded-xl border border-line-strong bg-white/[0.05]"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span
                className={cn(
                  "relative z-10 grid size-7 place-items-center rounded-lg transition-colors",
                  active
                    ? "bg-lin/15 text-lin-bright"
                    : "text-ink-3 group-hover:text-ink-2",
                  item.hero && !active && "text-lin/80"
                )}
              >
                <Icon name={item.icon} size={15.5} strokeWidth={2} />
              </span>
              <span className="relative z-10 flex-1">{item.label}</span>
              {item.hero && (
                <span className="relative z-10 size-1.5 rounded-full bg-lin shadow-[0_0_8px_rgba(124,108,255,0.9)]" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* LIN network pulse */}
      <div className="mx-3 mb-3 overflow-hidden rounded-xl border border-line bg-gradient-to-b from-white/[0.03] to-transparent p-3.5">
        <div className="flex items-center gap-2">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald" />
          </span>
          <span className="text-[11px] font-semibold tracking-tight text-ink-2">
            LIN is learning
          </span>
        </div>
        <p className="mt-2 text-[11px] leading-relaxed text-ink-3">
          <span className="tnum font-semibold text-ink-2">{pulse.contributorsToday}</span> teammates
          contributed{" "}
          <span className="tnum font-semibold text-ink-2">
            {pulse.knowledgeContributions.toLocaleString("en-IN")}
          </span>{" "}
          insights today
        </p>
      </div>

      {/* User */}
      <div className="border-t border-line p-3">
        <button className="flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left transition-colors hover:bg-white/[0.04]">
          <Avatar name={user.fullName} size="md" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[12.5px] font-medium text-ink">{user.fullName}</p>
            <p className="truncate text-[11px] text-ink-3">{user.role}</p>
          </div>
          <Icon name="ChevronsUpDown" size={14} className="text-ink-3" />
        </button>
      </div>
    </aside>
  );
}
