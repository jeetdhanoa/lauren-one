"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Layers, Swords, Target, AlertTriangle, Ban, Gauge } from "lucide-react";

import { PageHeader, SectionLabel } from "@/components/shared/page-header";
import { Stagger, StaggerItem } from "@/components/shared/reveal";
import { CountUp } from "@/components/ui/count-up";
import { cn } from "@/lib/utils";
import { deals, recColors, type Recommendation } from "@/lib/data/deals";
import { DealCard, FeaturedDealCard } from "./deal-card";

/* ── Filter definitions ────────────────────────────────────────────── */
type FilterKey = "All" | Recommendation;

const FILTERS: { key: FilterKey; label: string; hex?: string }[] = [
  { key: "All", label: "All Deals" },
  { key: "Fight This Deal", label: "Fight", hex: recColors["Fight This Deal"].hex },
  { key: "Pursue", label: "Pursue", hex: recColors["Pursue"].hex },
  { key: "Proceed with Caution", label: "Caution", hex: recColors["Proceed with Caution"].hex },
  { key: "Walk Away", label: "Walk Away", hex: recColors["Walk Away"].hex },
];

export default function DealsPage() {
  const [filter, setFilter] = useState<FilterKey>("All");

  /* Sort all deals by score desc, once. */
  const sorted = useMemo(
    () => [...deals].sort((a, b) => b.score - a.score),
    []
  );

  /* Aggregate stats over the full portfolio. */
  const stats = useMemo(() => {
    const totalValue = deals.reduce((s, d) => s + d.value, 0);
    const fight = deals.filter((d) => d.recommendation === "Fight This Deal").length;
    const walk = deals.filter((d) => d.recommendation === "Walk Away").length;
    const weightedScore =
      deals.reduce((s, d) => s + d.score * d.value, 0) / totalValue;
    return { totalValue, fight, walk, weightedScore: Math.round(weightedScore) };
  }, []);

  const tiles = [
    {
      icon: Layers,
      tone: "lin" as const,
      label: "Open Pipeline",
      value: (
        <CountUp
          value={stats.totalValue / 10000000}
          decimals={2}
          prefix="₹"
          suffix=" Cr"
        />
      ),
      sub: `${deals.length} active opportunities`,
    },
    {
      icon: Swords,
      tone: "emerald" as const,
      label: "Fight This Deal",
      value: <CountUp value={stats.fight} />,
      sub: "Maximum-investment deals",
    },
    {
      icon: Ban,
      tone: "rose" as const,
      label: "Walk Away",
      value: <CountUp value={stats.walk} />,
      sub: "LIN advises declining",
    },
    {
      icon: Gauge,
      tone: "amber" as const,
      label: "Weighted Deal IQ",
      value: <CountUp value={stats.weightedScore} />,
      sub: "Value-weighted quality",
    },
  ];

  const toneText: Record<string, string> = {
    lin: "text-lin-bright",
    emerald: "text-emerald",
    rose: "text-rose",
    amber: "text-amber",
  };
  const toneBg: Record<string, string> = {
    lin: "bg-lin/10 border-lin/25",
    emerald: "bg-emerald/10 border-emerald/25",
    rose: "bg-rose/10 border-rose/25",
    amber: "bg-amber/10 border-amber/25",
  };

  const visible = filter === "All" ? sorted : sorted.filter((d) => d.recommendation === filter);
  const featured = sorted[0];
  /* When showing All, the featured deal is rendered hero-style and excluded from the grid. */
  const gridDeals = filter === "All" ? visible.filter((d) => d.id !== featured.id) : visible;

  return (
    <div>
      <PageHeader
        eyebrow="DEAL IQ"
        title="Deal Intelligence"
        subtitle="LIN scores every open opportunity on margin, strategic fit, risk and OEM support — turning the pipeline into a ranked set of decisions: fight, pursue, proceed with caution, or walk away."
      />

      {/* ── Summary strip ─────────────────────────────────────────── */}
      <Stagger className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {tiles.map((t) => (
          <StaggerItem key={t.label}>
            <motion.div
              whileHover={{ y: -2 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="card-surface flex items-start gap-3.5 rounded-2xl p-4"
            >
              <span
                className={cn(
                  "grid size-9 shrink-0 place-items-center rounded-xl border",
                  toneBg[t.tone],
                  toneText[t.tone]
                )}
              >
                <t.icon size={16} strokeWidth={2} />
              </span>
              <div className="min-w-0">
                <p className="text-[10.5px] uppercase tracking-[0.13em] text-ink-4">
                  {t.label}
                </p>
                <p className="tnum mt-1 text-[22px] font-semibold leading-none tracking-tight text-ink">
                  {t.value}
                </p>
                <p className="mt-1.5 text-[11.5px] text-ink-3">{t.sub}</p>
              </div>
            </motion.div>
          </StaggerItem>
        ))}
      </Stagger>

      {/* ── Filter + featured ─────────────────────────────────────── */}
      <div className="mt-7 lg:mt-9">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <SectionLabel icon={<Target size={14} />}>Decision Board</SectionLabel>
          <div className="-mx-1 flex flex-wrap items-center gap-1.5 px-1">
            {FILTERS.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className={cn(
                    "inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-medium tracking-tight transition-colors lg:min-h-0",
                    active
                      ? "border-line-strong bg-white/[0.06] text-ink"
                      : "border-line bg-transparent text-ink-3 hover:border-line-strong hover:text-ink-2"
                  )}
                >
                  {f.hex && (
                    <span
                      className="size-1.5 rounded-full"
                      style={{ background: f.hex }}
                    />
                  )}
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured hero — only on All view */}
        {filter === "All" && (
          <motion.div
            key={featured.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mb-5"
          >
            <FeaturedDealCard deal={featured} />
          </motion.div>
        )}

        {/* Grid of remaining deals */}
        {gridDeals.length > 0 ? (
          <Stagger
            key={filter}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:gap-5 xl:grid-cols-2"
          >
            {gridDeals.map((d) => (
              <StaggerItem key={d.id} className="h-full">
                <DealCard deal={d} />
              </StaggerItem>
            ))}
          </Stagger>
        ) : (
          <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-line bg-white/[0.02] py-16 text-center">
            <AlertTriangle size={20} className="text-ink-4" />
            <p className="text-[13px] text-ink-3">
              No deals in this category right now.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
