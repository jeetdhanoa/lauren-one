"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  Wallet,
  AlertTriangle,
  Activity,
  Search,
} from "lucide-react";
import { customers, healthMeta, type Customer } from "@/lib/data/customers";
import { Badge } from "@/components/ui/badge";
import { Sparkline } from "@/components/ui/sparkline";
import { ScoreRing } from "@/components/ui/score-ring";
import { CountUp } from "@/components/ui/count-up";
import { PageHeader, SectionLabel } from "@/components/shared/page-header";
import { Reveal, Stagger, StaggerItem } from "@/components/shared/reveal";
import { inr, cn } from "@/lib/utils";

const FILTERS = [
  { key: "all", label: "All Accounts" },
  { key: "Strategic", label: "Strategic" },
  { key: "Enterprise", label: "Enterprise" },
  { key: "BFSI", label: "BFSI" },
] as const;

type FilterKey = (typeof FILTERS)[number]["key"];

function matchesFilter(c: Customer, f: FilterKey) {
  if (f === "all") return true;
  if (f === "BFSI") return c.vertical.includes("BFSI");
  return c.tier === f;
}

export default function CustomersPage() {
  const [filter, setFilter] = useState<FilterKey>("all");

  const list = useMemo(
    () => customers.filter((c) => matchesFilter(c, filter)),
    [filter]
  );

  const stats = useMemo(() => {
    const totalArr = customers.reduce((s, c) => s + c.arr, 0);
    const attention = customers.filter(
      (c) => c.health === "watch" || c.health === "at-risk"
    ).length;
    const avgHealth = Math.round(
      customers.reduce((s, c) => s + c.healthScore, 0) / customers.length
    );
    const pipeline = customers.reduce((s, c) => s + c.openPipeline, 0);
    return { totalArr, attention, avgHealth, pipeline };
  }, []);

  return (
    <div>
      <PageHeader
        eyebrow="CUSTOMER 360"
        title="Customer Directory"
        subtitle="Every Lauren relationship, unified — health, pipeline, and signals synthesized live by LIN."
        actions={
          <div className="flex h-9 items-center gap-2 rounded-lg border border-line bg-white/[0.03] px-3 text-[13px] text-ink-3">
            <Search size={14} />
            <span className="hidden sm:inline">Search accounts</span>
            <kbd className="hidden rounded border border-line bg-white/[0.04] px-1.5 py-0.5 text-[10px] text-ink-3 sm:inline">
              ⌘K
            </kbd>
          </div>
        }
      />

      {/* Aggregate stat tiles */}
      <Stagger className="mb-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            icon: Building2,
            label: "Total Accounts",
            value: String(customers.length),
            count: customers.length,
            sub: "Active relationships",
            tone: "lin" as const,
          },
          {
            icon: Wallet,
            label: "Total ARR",
            value: inr(stats.totalArr),
            sub: `${inr(stats.pipeline)} open pipeline`,
            tone: "emerald" as const,
          },
          {
            icon: AlertTriangle,
            label: "Need Attention",
            value: String(stats.attention),
            count: stats.attention,
            sub: "Watch / at-risk accounts",
            tone: "amber" as const,
          },
          {
            icon: Activity,
            label: "Avg. Health",
            value: String(stats.avgHealth),
            count: stats.avgHealth,
            sub: "Portfolio relationship score",
            tone: "cyan" as const,
          },
        ].map((t) => (
          <StaggerItem key={t.label}>
            <div className="card-surface group relative h-full overflow-hidden rounded-2xl p-4">
              <div
                className={cn(
                  "absolute -right-6 -top-6 size-20 rounded-full blur-2xl transition-opacity duration-300 group-hover:opacity-100",
                  t.tone === "lin" && "bg-lin/25 opacity-60",
                  t.tone === "emerald" && "bg-emerald/20 opacity-50",
                  t.tone === "amber" && "bg-amber/20 opacity-50",
                  t.tone === "cyan" && "bg-cyan/20 opacity-50"
                )}
              />
              <div className="relative flex items-center justify-between">
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-3">
                  {t.label}
                </span>
                <t.icon
                  size={15}
                  className={cn(
                    t.tone === "lin" && "text-lin-bright",
                    t.tone === "emerald" && "text-emerald",
                    t.tone === "amber" && "text-amber",
                    t.tone === "cyan" && "text-cyan"
                  )}
                />
              </div>
              <div className="relative mt-3 tnum text-[28px] font-semibold tracking-tight text-ink">
                {t.count !== undefined ? <CountUp value={t.count} /> : t.value}
              </div>
              <p className="relative mt-1 text-[12px] text-ink-3">{t.sub}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>

      {/* Filter chips */}
      <Reveal className="mb-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <SectionLabel>Accounts</SectionLabel>
          <div className="-mx-1 flex items-center gap-1.5 overflow-x-auto px-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden">
            {FILTERS.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className={cn(
                    "relative inline-flex min-h-11 shrink-0 items-center rounded-full border px-3.5 py-1.5 text-[12px] font-medium tracking-tight transition-all duration-200 lg:min-h-0",
                    active
                      ? "border-lin/40 bg-lin/12 text-lin-bright"
                      : "border-line bg-white/[0.02] text-ink-3 hover:border-line-strong hover:text-ink-2"
                  )}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      {/* Customer grid */}
      <Stagger
        key={filter}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
      >
        {list.map((c) => {
          const meta = healthMeta[c.health];
          const topSignal = c.signals[0];
          return (
            <StaggerItem key={c.id}>
              <Link href={`/customers/${c.id}`} className="group block h-full">
                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="card-surface relative flex h-full flex-col overflow-hidden rounded-2xl p-5 transition-colors duration-300 group-hover:border-line-strong"
                >
                  {/* Header row */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="grid size-12 shrink-0 place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] text-[15px] font-semibold tracking-tight text-ink shadow-inner"
                        style={{
                          boxShadow: `inset 0 0 0 1px rgba(255,255,255,0.04), 0 0 22px -10px ${meta.color}`,
                        }}
                      >
                        {c.logo}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h3 className="truncate text-[15px] font-semibold tracking-tight text-ink">
                            {c.name}
                          </h3>
                          <ArrowUpRight
                            size={14}
                            className="shrink-0 text-ink-4 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-lin-bright"
                          />
                        </div>
                        <p className="truncate text-[12px] text-ink-3">
                          {c.vertical}
                        </p>
                      </div>
                    </div>
                    <ScoreRing
                      value={c.healthScore}
                      size={46}
                      stroke={4}
                      tone={meta.tone === "lin" ? "lin" : meta.tone}
                    />
                  </div>

                  {/* Tier + owner + health pill */}
                  <div className="mt-4 flex flex-wrap items-center gap-1.5">
                    <Badge tone={c.tier === "Strategic" ? "lin" : "neutral"}>
                      {c.tier}
                    </Badge>
                    <Badge tone={meta.tone} dot>
                      {meta.label}
                    </Badge>
                  </div>

                  <div className="mt-3.5 flex items-center gap-2 text-[12px] text-ink-3">
                    <span className="size-5 grid place-items-center rounded-full bg-white/[0.05] text-[9px] font-semibold text-ink-2">
                      {c.accountOwner
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                    <span className="truncate">{c.accountOwner}</span>
                    <span className="text-ink-4">·</span>
                    <span className="truncate">{c.region}</span>
                  </div>

                  {/* Financials + sparkline */}
                  <div className="mt-4 flex items-end justify-between gap-3 border-t border-line pt-4">
                    <div className="grid grid-cols-2 gap-x-5 gap-y-1">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.12em] text-ink-4">
                          ARR
                        </p>
                        <p className="tnum text-[14px] font-semibold tracking-tight text-ink">
                          {inr(c.arr)}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.12em] text-ink-4">
                          Pipeline
                        </p>
                        <p className="tnum text-[14px] font-semibold tracking-tight text-ink">
                          {inr(c.openPipeline)}
                        </p>
                      </div>
                    </div>
                    <Sparkline
                      data={c.trend}
                      width={92}
                      height={36}
                      color={meta.color}
                    />
                  </div>

                  {/* Top signal */}
                  {topSignal && (
                    <div className="mt-4 flex items-center gap-2 rounded-lg border border-line bg-white/[0.02] px-3 py-2">
                      <span
                        className="size-1.5 shrink-0 rounded-full"
                        style={{
                          backgroundColor:
                            healthMeta[
                              topSignal.tone === "lin"
                                ? "healthy"
                                : topSignal.tone === "emerald"
                                ? "thriving"
                                : topSignal.tone === "amber"
                                ? "watch"
                                : "at-risk"
                            ].color,
                        }}
                      />
                      <p className="truncate text-[12px] text-ink-2">
                        {topSignal.label}
                      </p>
                    </div>
                  )}
                </motion.div>
              </Link>
            </StaggerItem>
          );
        })}
      </Stagger>
    </div>
  );
}
