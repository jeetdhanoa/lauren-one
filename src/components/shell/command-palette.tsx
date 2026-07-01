"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { nav } from "@/lib/nav";
import { customers } from "@/lib/data/customers";
import { deals } from "@/lib/data/deals";
import { Icon } from "@/components/ui/icon";
import { LinOrb } from "@/components/brand/logo";
import { cn, inr } from "@/lib/utils";
import { ArrowRight, CornerDownLeft } from "lucide-react";

interface Cmd {
  id: string;
  group: "Ask LIN" | "Jump to" | "Customers" | "Deals";
  label: string;
  sublabel?: string;
  icon?: string;
  mono?: string;
  keywords: string;
  run: () => void;
}

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const ask = (q: string) => {
    const query = q.trim();
    if (!query) return;
    window.dispatchEvent(new CustomEvent("lin:ask", { detail: { query } }));
    router.push(`/copilot?q=${encodeURIComponent(query)}`);
    onClose();
  };

  const go = (href: string) => {
    router.push(href);
    onClose();
  };

  const items = useMemo<Cmd[]>(() => {
    const q = query.trim().toLowerCase();
    const list: Cmd[] = [];

    if (q) {
      list.push({
        id: "ask",
        group: "Ask LIN",
        label: `Ask LIN about “${query.trim()}”`,
        sublabel: "Synthesize an answer from everything Lauren knows",
        keywords: q,
        run: () => ask(query),
      });
    }

    nav.forEach((n) =>
      list.push({
        id: `nav-${n.href}`,
        group: "Jump to",
        label: n.label,
        sublabel: n.hint,
        icon: n.icon,
        keywords: `${n.label} ${n.hint}`.toLowerCase(),
        run: () => go(n.href),
      })
    );

    customers.forEach((c) =>
      list.push({
        id: `cust-${c.id}`,
        group: "Customers",
        label: c.name,
        sublabel: `${c.vertical} · ${c.tier}`,
        mono: c.logo,
        keywords: `${c.name} ${c.vertical} ${c.tier} ${c.accountOwner}`.toLowerCase(),
        run: () => go(`/customers/${c.id}`),
      })
    );

    deals.forEach((d) =>
      list.push({
        id: `deal-${d.id}`,
        group: "Deals",
        label: d.name,
        sublabel: `${d.customer} · ${inr(d.value)} · Score ${d.score}`,
        mono: d.customerLogo,
        keywords: `${d.name} ${d.customer} ${d.oem}`.toLowerCase(),
        run: () => go("/deals"),
      })
    );

    if (!q) return list.filter((i) => i.group !== "Deals" || false).slice(0, 12);
    return list.filter((i) => i.group === "Ask LIN" || i.keywords.includes(q));
  }, [query]); // eslint-disable-line react-hooks/exhaustive-deps

  // Reset selection when results change
  useEffect(() => setSel(0), [query]);

  // Focus input + reset on open
  useEffect(() => {
    if (open) {
      setQuery("");
      setSel(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  // Keep selected item scrolled into view
  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-idx="${sel}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [sel]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSel((s) => Math.min(s + 1, items.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSel((s) => Math.max(s - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      items[sel]?.run();
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    }
  };

  // Group items in display order while keeping a flat index for keyboard nav
  let flat = -1;
  const groups: { name: string; items: { cmd: Cmd; idx: number }[] }[] = [];
  items.forEach((cmd) => {
    flat++;
    const g = groups.find((x) => x.name === cmd.group);
    const entry = { cmd, idx: flat };
    if (g) g.items.push(entry);
    else groups.push({ name: cmd.group, items: [entry] });
  });

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[80] flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-line-strong bg-overlay/95 shadow-[0_40px_120px_-24px_rgba(0,0,0,0.95)] backdrop-blur-2xl"
          >
            {/* Input */}
            <div className="flex items-center gap-3 border-b border-line px-4">
              <LinOrb size={20} />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Ask LIN, or jump to a customer, deal, or page…"
                className="h-14 flex-1 bg-transparent text-[15px] text-ink placeholder:text-ink-4 focus:outline-none"
              />
              <kbd className="hidden rounded-md border border-line bg-white/[0.04] px-1.5 py-0.5 text-[10px] font-medium text-ink-3 sm:block">
                esc
              </kbd>
            </div>

            {/* Results */}
            <div ref={listRef} className="max-h-[52vh] overflow-y-auto p-2">
              {items.length === 0 && (
                <div className="px-3 py-8 text-center">
                  <p className="text-[13px] text-ink-3">
                    Press{" "}
                    <span className="text-ink-2">Enter</span> to ask LIN about “{query.trim()}”
                  </p>
                </div>
              )}
              {groups.map((g) => (
                <div key={g.name} className="mb-1">
                  <p className="px-3 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-4">
                    {g.name}
                  </p>
                  {g.items.map(({ cmd, idx }) => {
                    const isAsk = cmd.group === "Ask LIN";
                    const selected = idx === sel;
                    return (
                      <button
                        key={cmd.id}
                        data-idx={idx}
                        onMouseMove={() => setSel(idx)}
                        onClick={cmd.run}
                        className={cn(
                          "group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                          selected ? "bg-white/[0.06]" : "hover:bg-white/[0.03]"
                        )}
                      >
                        <span
                          className={cn(
                            "grid size-8 shrink-0 place-items-center rounded-lg text-[11px] font-semibold",
                            isAsk
                              ? "bg-lin/15 text-lin-bright"
                              : cmd.mono
                                ? "bg-white/[0.05] text-ink-2"
                                : "bg-white/[0.05] text-ink-3"
                          )}
                        >
                          {isAsk ? (
                            <LinOrb size={16} />
                          ) : cmd.mono ? (
                            cmd.mono
                          ) : (
                            <Icon name={cmd.icon ?? "ArrowRight"} size={15} />
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[13.5px] font-medium text-ink">
                            {cmd.label}
                          </span>
                          {cmd.sublabel && (
                            <span className="block truncate text-[11.5px] text-ink-3">
                              {cmd.sublabel}
                            </span>
                          )}
                        </span>
                        <span
                          className={cn(
                            "shrink-0 text-ink-4 transition-opacity",
                            selected ? "opacity-100" : "opacity-0"
                          )}
                        >
                          {isAsk ? <CornerDownLeft size={14} /> : <ArrowRight size={14} />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-line px-4 py-2.5 text-[11px] text-ink-4">
              <span className="flex items-center gap-1.5">
                <LinOrb size={13} /> Lauren Intelligence Network
              </span>
              <span className="hidden items-center gap-3 sm:flex">
                <span className="flex items-center gap-1">
                  <kbd className="rounded border border-line bg-white/[0.04] px-1">↑↓</kbd> navigate
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="rounded border border-line bg-white/[0.04] px-1">↵</kbd> select
                </span>
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
