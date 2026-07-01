"use client";

import { motion } from "framer-motion";
import {
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from "recharts";
import {
  ArrowDownRight,
  ArrowUpRight,
  Building2,
  CalendarDays,
  CircleDot,
  Minus,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Trophy,
  User,
  XCircle,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ScoreRing } from "@/components/ui/score-ring";
import { Spotlight } from "@/components/ui/spotlight";
import { LinOrb } from "@/components/brand/logo";
import { cn, inr } from "@/lib/utils";
import { recColors, type Deal } from "@/lib/data/deals";

/* Score → ScoreRing tone */
function scoreTone(score: number): "emerald" | "amber" | "rose" {
  return score >= 75 ? "emerald" : score >= 50 ? "amber" : "rose";
}

const impactProgressTone: Record<
  "positive" | "negative" | "neutral",
  "emerald" | "rose" | "neutral"
> = {
  positive: "emerald",
  negative: "rose",
  neutral: "neutral",
};

/* Build the radar dataset — lower-is-better metrics inverted so "good = full". */
function radarData(m: Deal["metrics"]) {
  return [
    { axis: "Margin", value: m.marginQuality },
    { axis: "Fit", value: m.strategicFit },
    { axis: "OEM", value: m.oemSupport },
    { axis: "Collection", value: 100 - m.collectionRisk },
    { axis: "Delivery", value: 100 - m.deliveryComplexity },
    { axis: "Competition", value: 100 - m.competitivePressure },
  ];
}

const breakdownRows = (m: Deal["metrics"]) =>
  [
    { label: "Margin Quality", value: m.marginQuality },
    { label: "Strategic Fit", value: m.strategicFit },
    { label: "OEM Support", value: m.oemSupport },
    { label: "Collection Safety", value: 100 - m.collectionRisk, inverted: true },
    { label: "Delivery Ease", value: 100 - m.deliveryComplexity, inverted: true },
    { label: "Competitive Edge", value: 100 - m.competitivePressure, inverted: true },
  ] as const;

function MetricTone(value: number): "emerald" | "amber" | "rose" {
  return value >= 70 ? "emerald" : value >= 45 ? "amber" : "rose";
}

/* ── Recommendation banner ─────────────────────────────────────────── */
function RecBanner({ deal }: { deal: Deal }) {
  const rc = recColors[deal.recommendation];
  const hex = rc.hex;
  return (
    <div
      className="flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5"
      style={{
        borderColor: `${hex}40`,
        background: `linear-gradient(100deg, ${hex}1f, ${hex}08)`,
        boxShadow: `0 0 24px -12px ${hex}99`,
      }}
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <span
          className="grid size-7 shrink-0 place-items-center rounded-lg"
          style={{ background: `${hex}22`, color: hex }}
        >
          <Sparkles size={14} strokeWidth={2.2} />
        </span>
        <div className="min-w-0 leading-tight">
          <p
            className="truncate text-[14px] font-semibold tracking-tight"
            style={{ color: hex }}
          >
            {deal.recommendation}
          </p>
          <p className="text-[10.5px] uppercase tracking-[0.13em] text-ink-4">
            LIN Recommendation
          </p>
        </div>
      </div>
      <div className="shrink-0 text-right leading-tight">
        <p className="tnum text-[13px] font-semibold text-ink">{deal.confidence}%</p>
        <p className="text-[10px] uppercase tracking-[0.12em] text-ink-4">Confidence</p>
      </div>
    </div>
  );
}

/* ── Factor list ───────────────────────────────────────────────────── */
function FactorList({ deal }: { deal: Deal }) {
  return (
    <div className="space-y-3">
      {deal.factors.map((f) => {
        const positive = f.impact === "positive";
        const neutral = f.impact === "neutral";
        const color = positive ? "#34d399" : neutral ? "#9b8cff" : "#fb7185";
        const Arrow = positive ? ArrowUpRight : neutral ? Minus : ArrowDownRight;
        return (
          <div key={f.label} className="flex gap-3">
            <span
              className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-md"
              style={{ background: `${color}1c`, color }}
            >
              <Arrow size={13} strokeWidth={2.4} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[13px] font-semibold tracking-tight text-ink">
                  {f.label}
                </span>
                <span
                  className="tnum text-[11px] font-medium"
                  style={{ color }}
                >
                  {positive ? "+" : neutral ? "" : "−"}
                  {f.weight}
                </span>
              </div>
              <div className="mt-1.5">
                <Progress
                  value={f.weight}
                  tone={impactProgressTone[f.impact]}
                  height={4}
                />
              </div>
              <p className="mt-1.5 text-[12px] leading-relaxed text-ink-3">{f.note}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ── Score breakdown (bars) ────────────────────────────────────────── */
function ScoreBreakdown({ deal }: { deal: Deal }) {
  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
      {breakdownRows(deal.metrics).map((row) => (
        <div key={row.label}>
          <div className="mb-1 flex items-baseline justify-between">
            <span className="text-[11.5px] font-medium text-ink-2">{row.label}</span>
            <span className="tnum text-[11px] text-ink-3">{row.value}</span>
          </div>
          <Progress value={row.value} tone={MetricTone(row.value)} height={5} />
        </div>
      ))}
    </div>
  );
}

/* ── Radar ─────────────────────────────────────────────────────────── */
function MetricRadar({ deal, accent }: { deal: Deal; accent: string }) {
  const data = radarData(deal.metrics);
  const gid = `radar-${deal.id}`;
  return (
    <div className="h-56 w-full lg:h-[208px]">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} outerRadius="72%">
          <defs>
            <radialGradient id={gid} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={accent} stopOpacity={0.45} />
              <stop offset="100%" stopColor={accent} stopOpacity={0.12} />
            </radialGradient>
          </defs>
          <PolarGrid stroke="rgba(255,255,255,0.08)" />
          <PolarAngleAxis
            dataKey="axis"
            tick={{ fill: "#8a8a98", fontSize: 10.5 }}
            tickLine={false}
          />
          <Radar
            dataKey="value"
            stroke={accent}
            strokeWidth={1.6}
            fill={`url(#${gid})`}
            fillOpacity={1}
            isAnimationActive
            animationDuration={900}
            animationEasing="ease-out"
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}

/* ── Meta row (oem / vertical / stage / close / owner) ─────────────── */
function MetaRow({ deal }: { deal: Deal }) {
  const items = [
    { icon: Building2, value: deal.oem, label: "OEM" },
    { icon: ShieldCheck, value: deal.vertical, label: "Vertical" },
    { icon: CircleDot, value: deal.stage, label: "Stage" },
    { icon: CalendarDays, value: deal.closeDate, label: "Close" },
    { icon: User, value: deal.owner, label: "Owner" },
  ];
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
      {items.map((it) => (
        <div key={it.label} className="flex items-center gap-1.5">
          <it.icon size={13} className="text-ink-4" strokeWidth={1.9} />
          <span className="text-[12px] text-ink-2">{it.value}</span>
        </div>
      ))}
    </div>
  );
}

/* ── Rationale callout ─────────────────────────────────────────────── */
function Rationale({ text }: { text: string }) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-lin/20 bg-lin/[0.06] p-4">
      <div className="flex items-center gap-2 pb-2">
        <LinOrb size={16} />
        <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-lin-bright">
          LIN Rationale
        </span>
      </div>
      <p className="text-[12.5px] leading-relaxed text-ink-2">{text}</p>
    </div>
  );
}

/* ── Similar deals chips ───────────────────────────────────────────── */
function SimilarDeals({ deal }: { deal: Deal }) {
  return (
    <div className="space-y-2">
      <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-4">
        Precedents
      </p>
      <div className="flex flex-wrap gap-2">
        {deal.similarDeals.map((s) => {
          const won = s.outcome === "Won";
          return (
            <div
              key={s.name}
              title={s.reason}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px]",
                won
                  ? "border-emerald/25 bg-emerald/[0.08] text-emerald"
                  : "border-rose/25 bg-rose/[0.08] text-rose"
              )}
            >
              {won ? (
                <Trophy size={11} strokeWidth={2.1} />
              ) : (
                <XCircle size={11} strokeWidth={2.1} />
              )}
              <span className="font-medium text-ink-2">{s.name}</span>
              <span className="opacity-80">· {s.outcome}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── Customer monogram ─────────────────────────────────────────────── */
function Monogram({ deal, size = 48 }: { deal: Deal; size?: number }) {
  const accent = recColors[deal.recommendation].hex;
  return (
    <span
      className="grid shrink-0 place-items-center rounded-xl border font-mono text-[15px] font-semibold tracking-tight"
      style={{
        width: size,
        height: size,
        borderColor: `${accent}33`,
        background: `linear-gradient(135deg, ${accent}1f, rgba(255,255,255,0.02))`,
        color: accent,
      }}
    >
      {deal.customerLogo}
    </span>
  );
}

/* ════════════════════════════════════════════════════════════════════
   FEATURED (hero) card — full width
   ════════════════════════════════════════════════════════════════════ */
export function FeaturedDealCard({ deal }: { deal: Deal }) {
  const accent = recColors[deal.recommendation].hex;
  return (
    <Spotlight className="rounded-2xl">
      <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}>
        <Card className="relative overflow-hidden p-0">
        {/* ambient accent glow */}
        <div
          className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full opacity-50 blur-3xl"
          style={{ background: `radial-gradient(circle, ${accent}40, transparent 70%)` }}
        />
        <div className="relative grid grid-cols-1 gap-0 lg:grid-cols-[1.4fr_1fr]">
          {/* LEFT */}
          <div className="border-line p-5 lg:border-r lg:p-7">
            <div className="flex items-start justify-between gap-4">
              <div className="flex min-w-0 items-start gap-3.5">
                <Monogram deal={deal} size={52} />
                <div className="min-w-0">
                  <div className="mb-1.5 flex items-center gap-2">
                    <Badge tone="lin" dot>
                      Featured · Highest IQ
                    </Badge>
                  </div>
                  <h3 className="text-[18px] font-semibold leading-tight tracking-tight text-ink lg:text-[20px]">
                    {deal.name}
                  </h3>
                  <p className="mt-0.5 text-[13px] text-ink-3">{deal.customer}</p>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <MetaRow deal={deal} />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="min-w-0 rounded-xl border border-line bg-white/[0.02] px-4 py-3">
                <p className="text-[10.5px] uppercase tracking-[0.13em] text-ink-4">Deal Value</p>
                <p className="tnum mt-1 truncate text-[17px] font-semibold tracking-tight text-ink lg:text-[19px]">
                  {inr(deal.value)}
                </p>
              </div>
              <div className="min-w-0 rounded-xl border border-line bg-white/[0.02] px-4 py-3">
                <p className="text-[10.5px] uppercase tracking-[0.13em] text-ink-4">Margin</p>
                <p className="tnum mt-1 flex items-center gap-1.5 text-[17px] font-semibold tracking-tight text-ink lg:text-[19px]">
                  {deal.margin}%
                  <TrendingUp size={15} className="text-emerald" strokeWidth={2} />
                </p>
              </div>
            </div>

            <div className="mt-6">
              <p className="mb-3 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-4">
                Why LIN scored this {deal.score}
              </p>
              <FactorList deal={deal} />
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex flex-col gap-5 p-5 lg:p-7">
            <div className="flex items-center justify-center gap-6">
              <ScoreRing
                value={deal.score}
                size={132}
                stroke={10}
                tone={scoreTone(deal.score)}
                sublabel="Deal IQ"
              />
            </div>
            <RecBanner deal={deal} />
            <MetricRadar deal={deal} accent={accent} />
            <Rationale text={deal.rationale} />
            <SimilarDeals deal={deal} />
          </div>
        </div>
        </Card>
      </motion.div>
    </Spotlight>
  );
}

/* ════════════════════════════════════════════════════════════════════
   STANDARD Deal IQ card
   ════════════════════════════════════════════════════════════════════ */
export function DealCard({ deal }: { deal: Deal }) {
  const accent = recColors[deal.recommendation].hex;
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="h-full"
    >
      <Card className="relative flex h-full flex-col overflow-hidden p-0">
        <div
          className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full opacity-40 blur-3xl"
          style={{ background: `radial-gradient(circle, ${accent}33, transparent 70%)` }}
        />
        {/* Header */}
        <div className="relative flex items-start gap-3.5 p-5 pb-4">
          <Monogram deal={deal} />
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-[15px] font-semibold tracking-tight text-ink">
              {deal.name}
            </h3>
            <p className="mt-0.5 text-[12.5px] text-ink-3">{deal.customer}</p>
          </div>
          <ScoreRing
            value={deal.score}
            size={64}
            stroke={6}
            tone={scoreTone(deal.score)}
          />
        </div>

        <div className="px-5">
          <RecBanner deal={deal} />
        </div>

        {/* meta + value */}
        <div className="px-5 pt-4">
          <MetaRow deal={deal} />
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="min-w-0 rounded-lg border border-line bg-white/[0.02] px-3 py-2">
              <p className="text-[10px] uppercase tracking-[0.12em] text-ink-4">Value</p>
              <p className="tnum mt-0.5 truncate text-[15px] font-semibold tracking-tight text-ink">
                {inr(deal.value)}
              </p>
            </div>
            <div className="min-w-0 rounded-lg border border-line bg-white/[0.02] px-3 py-2">
              <p className="text-[10px] uppercase tracking-[0.12em] text-ink-4">Margin</p>
              <p className="tnum mt-0.5 truncate text-[15px] font-semibold tracking-tight text-ink">
                {deal.margin}%
              </p>
            </div>
          </div>
        </div>

        {/* factors */}
        <div className="px-5 pt-5">
          <p className="mb-3 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-4">
            Scoring Factors
          </p>
          <FactorList deal={deal} />
        </div>

        {/* breakdown */}
        <div className="px-5 pt-5">
          <p className="mb-3 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-4">
            Score Breakdown
          </p>
          <ScoreBreakdown deal={deal} />
        </div>

        {/* rationale */}
        <div className="px-5 pt-5">
          <Rationale text={deal.rationale} />
        </div>

        {/* precedents — pinned to bottom */}
        <div className="mt-auto p-5 pt-5">
          <SimilarDeals deal={deal} />
        </div>
      </Card>
    </motion.div>
  );
}
