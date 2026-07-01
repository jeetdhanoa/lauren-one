"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowDownRight,
  ArrowUpRight,
  ChevronDown,
  Crosshair,
  Minus,
  ShieldCheck,
  Swords,
  Tag,
  Target,
  TrendingUp,
  Trophy,
  Zap,
} from "lucide-react";
import { PageHeader, SectionLabel } from "@/components/shared/page-header";
import { Reveal, Stagger, StaggerItem } from "@/components/shared/reveal";
import { Card } from "@/components/ui/card";
import { Badge, type BadgeTone } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Sparkline } from "@/components/ui/sparkline";
import { CountUp } from "@/components/ui/count-up";
import { Spotlight } from "@/components/ui/spotlight";
import {
  competitors,
  lossReasons,
  pricingIntel,
  winLossTrend,
} from "@/lib/data/competitors";
import { Heatmap } from "./heatmap";
import { cn } from "@/lib/utils";

// ── Derived aggregates ────────────────────────────────────────────────────
const ranked = [...competitors].sort((a, b) => b.winRateVsUs - a.winRateVsUs);
const totalContested = competitors.reduce((s, c) => s + c.dealsContested, 0);

const latest = winLossTrend[winLossTrend.length - 1];
const first = winLossTrend[0];
const ourWinRate = Math.round((latest.wins / (latest.wins + latest.losses)) * 100);
const firstWinRate = Math.round((first.wins / (first.wins + first.losses)) * 100);
const winRateDelta = ourWinRate - firstWinRate;

const biggestThreat = ranked[0];

const trendData = winLossTrend.map((d) => ({
  ...d,
  rate: Math.round((d.wins / (d.wins + d.losses)) * 100),
}));

// ── Threat-level theming ──────────────────────────────────────────────────
const threatTone: Record<string, BadgeTone> = {
  Critical: "rose",
  High: "amber",
  Moderate: "lin",
  Low: "emerald",
};
const threatColor: Record<string, string> = {
  Critical: "#fb7185",
  High: "#fbbf24",
  Moderate: "#7c6cff",
  Low: "#34d399",
};

// ── Tiles ─────────────────────────────────────────────────────────────────
type Tile = {
  label: string;
  value: string;
  sub: string;
  icon: typeof Swords;
  accent: string;
  delta?: "up";
  count?: number;
  suffix?: string;
};

const tiles: Tile[] = [
  {
    label: "Deals contested",
    value: totalContested.toString(),
    count: totalContested,
    sub: "across 5 active rivals",
    icon: Swords,
    accent: "text-lin-bright",
  },
  {
    label: "Our win rate",
    value: `${ourWinRate}%`,
    count: ourWinRate,
    suffix: "%",
    sub: `+${winRateDelta} pts vs. ${first.q}`,
    icon: Trophy,
    accent: "text-emerald",
    delta: "up",
  },
  {
    label: "Biggest threat",
    value: biggestThreat.name,
    sub: `${biggestThreat.winRateVsUs}% win rate vs. us`,
    icon: Crosshair,
    accent: "text-rose",
  },
  {
    label: "Momentum",
    value: "Improving",
    sub: `${latest.wins} wins last quarter`,
    icon: TrendingUp,
    accent: "text-cyan",
    delta: "up",
  },
];

// ── Custom recharts tooltip ───────────────────────────────────────────────
type TipPayload = { name: string; value: number; color: string };
function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: TipPayload[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-line-strong bg-elevated/95 px-3.5 py-2.5 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.7)] backdrop-blur-md">
      <p className="mb-1.5 text-[11px] font-semibold tracking-tight text-ink-2">{label}</p>
      <div className="flex flex-col gap-1">
        {payload.map((p) => (
          <div key={p.name} className="flex items-center gap-2 text-[12px]">
            <span className="size-2 rounded-full" style={{ background: p.color }} />
            <span className="capitalize text-ink-3">{p.name}</span>
            <span className="ml-auto font-semibold tabular-nums text-ink">{p.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Loss-reason trend glyphs ──────────────────────────────────────────────
const lossTrendMeta = {
  up: { icon: ArrowUpRight, color: "text-rose", label: "Worsening" },
  down: { icon: ArrowDownRight, color: "text-emerald", label: "Improving" },
  flat: { icon: Minus, color: "text-ink-3", label: "Stable" },
} as const;

// ── Strategic plays (synthesized from the data) ───────────────────────────
const plays = [
  {
    icon: ShieldCheck,
    tone: "amber" as BadgeTone,
    title: "Counter Cisco's SASE bundle",
    body: "Cisco leads BFSI at a 42% win rate by masking a security premium inside network spend. Lead with best-of-breed Zero Trust and quantify the CrowdStrike + Palo Alto MTTR edge — backed by HDFC and Axis proof points.",
    metric: "Cisco · 42% vs. us",
  },
  {
    icon: Tag,
    tone: "rose" as BadgeTone,
    title: "Defend renewals vs. Fortinet-direct",
    body: "Fortinet is going direct on renewals at 38–45% discounts. Wrap hardware in managed services to shift the conversation from box price to lifecycle TCO, and escalate to the alliance team to enforce partner-of-record.",
    metric: "34% of losses on price",
  },
  {
    icon: Zap,
    tone: "lin" as BadgeTone,
    title: "Press the SI flank in Manufacturing",
    body: "We already out-win TCS and Wipro in Manufacturing (64–68%). Position specialist depth over generalist breadth, move faster than their procurement cycles, and bring OEM principal engineers to win the technical evaluation decisively.",
    metric: "Up to 68% win rate",
  },
];

export default function CompetitionPage() {
  const [openId, setOpenId] = useState<string | null>(biggestThreat.id);

  return (
    <div className="pb-16">
      <PageHeader
        eyebrow="COMPETITION HUB"
        title="Competitive Intelligence"
        subtitle="LIN tracks every contested deal — win/loss patterns, pricing intel, and battle-tested playbooks for each rival."
        actions={
          <Badge tone="lin" dot>
            5 rivals tracked
          </Badge>
        }
      />

      {/* ── Aggregate tiles ─────────────────────────────────────────── */}
      <Stagger className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
        {tiles.map((t) => (
          <StaggerItem key={t.label}>
            <Card hover className="h-full p-4 lg:p-5">
              <div className="mb-3 flex items-center justify-between lg:mb-4">
                <span className="text-[11px] font-medium uppercase tracking-[0.13em] text-ink-3">
                  {t.label}
                </span>
                <t.icon size={15} className={cn(t.accent, "opacity-80")} strokeWidth={2} />
              </div>
              <div className="flex items-end justify-between gap-2">
                <span className="text-[22px] font-semibold leading-none tracking-tight text-ink lg:text-[26px]">
                  {t.count !== undefined ? (
                    <CountUp value={t.count} suffix={t.suffix} />
                  ) : (
                    t.value
                  )}
                </span>
                {t.delta === "up" && (
                  <ArrowUpRight size={16} className="mb-0.5 text-emerald" strokeWidth={2.5} />
                )}
              </div>
              <p className="mt-2 text-[12px] text-ink-3">{t.sub}</p>
            </Card>
          </StaggerItem>
        ))}
      </Stagger>

      {/* ── Win/Loss trend + Loss reasons ───────────────────────────── */}
      <div className="mt-7 grid grid-cols-1 gap-4 lg:mt-9 lg:grid-cols-5 lg:gap-5">
        <Reveal className="lg:col-span-3">
          <Spotlight className="h-full rounded-2xl">
          <Card className="h-full p-4 lg:p-5">
            <SectionLabel
              icon={<TrendingUp size={14} />}
              action={
                <span className="text-[12px] font-medium text-emerald">
                  +{winRateDelta} pts win-rate
                </span>
              }
            >
              Win / Loss Trend
            </SectionLabel>
            <p className="-mt-1.5 mb-4 text-[12.5px] text-ink-3">
              Contested-deal outcomes by quarter — wins climbing from {firstWinRate}% to{" "}
              {ourWinRate}%.
            </p>
            <div className="h-56 w-full lg:h-[252px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData} margin={{ top: 8, right: 6, left: -18, bottom: 0 }}>
                  <defs>
                    <linearGradient id="winFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#34d399" stopOpacity={0.34} />
                      <stop offset="100%" stopColor="#34d399" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="lossFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#fb7185" stopOpacity={0.22} />
                      <stop offset="100%" stopColor="#fb7185" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    stroke="rgba(255,255,255,0.06)"
                    vertical={false}
                    strokeDasharray="0"
                  />
                  <XAxis
                    dataKey="q"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "#6e6e7c", fontSize: 11 }}
                    dy={6}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "#6e6e7c", fontSize: 11 }}
                    width={42}
                  />
                  <Tooltip
                    cursor={{ stroke: "rgba(255,255,255,0.12)", strokeWidth: 1 }}
                    content={<ChartTooltip />}
                  />
                  <Area
                    type="monotone"
                    dataKey="wins"
                    stroke="#34d399"
                    strokeWidth={2.25}
                    fill="url(#winFill)"
                    dot={{ r: 3, fill: "#34d399", strokeWidth: 0 }}
                    activeDot={{ r: 4.5, fill: "#34d399", stroke: "#08080b", strokeWidth: 2 }}
                  />
                  <Area
                    type="monotone"
                    dataKey="losses"
                    stroke="#fb7185"
                    strokeWidth={2.25}
                    fill="url(#lossFill)"
                    dot={{ r: 3, fill: "#fb7185", strokeWidth: 0 }}
                    activeDot={{ r: 4.5, fill: "#fb7185", stroke: "#08080b", strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-3 flex items-center gap-5 border-t border-line pt-3">
              <span className="flex items-center gap-2 text-[12px] text-ink-2">
                <span className="size-2 rounded-full bg-emerald" /> Wins
              </span>
              <span className="flex items-center gap-2 text-[12px] text-ink-2">
                <span className="size-2 rounded-full bg-rose" /> Losses
              </span>
            </div>
          </Card>
          </Spotlight>
        </Reveal>

        {/* Loss reasons */}
        <Reveal className="lg:col-span-2" delay={0.08}>
          <Card className="h-full p-4 lg:p-5">
            <SectionLabel icon={<Target size={14} />}>Why We Lose</SectionLabel>
            <p className="-mt-1.5 mb-4 text-[12.5px] text-ink-3">
              Loss drivers across the last four quarters.
            </p>
            <Stagger className="flex flex-col gap-3.5">
              {lossReasons.map((r) => {
                const meta = lossTrendMeta[r.trend];
                return (
                  <StaggerItem key={r.reason}>
                    <div className="flex items-center gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="mb-1.5 flex items-center justify-between gap-2">
                          <span className="truncate text-[13px] font-medium tracking-tight text-ink-2">
                            {r.reason}
                          </span>
                          <span className="flex shrink-0 items-center gap-1.5">
                            <meta.icon size={13} className={meta.color} strokeWidth={2.5} />
                            <span className="w-9 text-right text-[13px] font-semibold tabular-nums text-ink">
                              {r.share}%
                            </span>
                          </span>
                        </div>
                        <Progress
                          value={r.share * 2.6}
                          tone={r.trend === "down" ? "emerald" : r.trend === "up" ? "rose" : "neutral"}
                          height={6}
                        />
                      </div>
                    </div>
                  </StaggerItem>
                );
              })}
            </Stagger>
          </Card>
        </Reveal>
      </div>

      {/* ── Competitor leaderboard ──────────────────────────────────── */}
      <div className="mt-8 lg:mt-10">
        <SectionLabel
          icon={<Swords size={14} />}
          action={<span className="text-[12px] text-ink-3">Ranked by win rate vs. us</span>}
        >
          Competitor Leaderboard
        </SectionLabel>

        {/* Column legend */}
        <div className="mb-2 hidden grid-cols-[36px_1fr_120px_140px_120px_120px_128px] items-center gap-4 px-5 text-[10.5px] font-medium uppercase tracking-[0.12em] text-ink-4 lg:grid">
          <span>#</span>
          <span>Competitor</span>
          <span>Threat</span>
          <span>Win rate vs. us</span>
          <span className="text-right">Deals</span>
          <span className="text-right">Avg disc.</span>
          <span className="text-right">9-Q trend</span>
        </div>

        <Stagger className="flex flex-col gap-2.5">
          {ranked.map((c, i) => {
            const open = openId === c.id;
            const tone = threatTone[c.threatLevel];
            const color = threatColor[c.threatLevel];
            const progressTone =
              c.threatLevel === "Critical" || c.threatLevel === "High"
                ? "rose"
                : c.threatLevel === "Moderate"
                  ? "lin"
                  : "emerald";
            return (
              <StaggerItem key={c.id}>
                <Card
                  className={cn(
                    "overflow-hidden p-0 transition-colors duration-300",
                    open && "ring-1 ring-line-strong"
                  )}
                >
                  {/* Row — desktop table layout (≥lg, unchanged) */}
                  <button
                    onClick={() => setOpenId(open ? null : c.id)}
                    className="group hidden w-full grid-cols-[36px_1fr_120px_140px_120px_120px_128px] items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-white/[0.015] lg:grid"
                  >
                    {/* Rank */}
                    <span className="text-[15px] font-semibold tabular-nums text-ink-3">
                      {i + 1}
                    </span>

                    {/* Monogram + name */}
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span
                        className="flex size-10 shrink-0 items-center justify-center rounded-xl border text-[13px] font-bold tracking-tight"
                        style={{
                          background: `${color}14`,
                          borderColor: `${color}33`,
                          color,
                        }}
                      >
                        {c.logo}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-[14.5px] font-semibold tracking-tight text-ink">
                          {c.name}
                        </p>
                        <p className="mt-0.5 text-[12px] text-ink-3">{c.type}</p>
                      </div>
                    </div>

                    {/* Threat */}
                    <div>
                      <Badge tone={tone} dot>
                        {c.threatLevel}
                      </Badge>
                    </div>

                    {/* Win rate */}
                    <div>
                      <div className="mb-1 flex items-baseline gap-1">
                        <CountUp
                          value={c.winRateVsUs}
                          className="text-[16px] font-semibold tabular-nums text-ink"
                        />
                        <span className="text-[11px] text-ink-3">%</span>
                      </div>
                      <Progress value={c.winRateVsUs} tone={progressTone} height={5} />
                    </div>

                    {/* Deals */}
                    <span className="text-right text-[14px] font-medium tabular-nums text-ink-2">
                      {c.dealsContested}
                    </span>

                    {/* Avg discount */}
                    <span className="text-right text-[14px] font-medium tabular-nums text-ink-2">
                      {c.avgDiscount}%
                    </span>

                    {/* Sparkline + chevron */}
                    <div className="flex items-center justify-end gap-2">
                      <span>
                        <Sparkline data={c.trend} width={92} height={34} color={color} />
                      </span>
                      <ChevronDown
                        size={17}
                        className={cn(
                          "text-ink-3 transition-transform duration-300 group-hover:text-ink-2",
                          open && "rotate-180"
                        )}
                      />
                    </div>
                  </button>

                  {/* Row — mobile stacked card layout (<lg) */}
                  <button
                    onClick={() => setOpenId(open ? null : c.id)}
                    className="flex w-full flex-col gap-3 px-4 py-4 text-left transition-colors hover:bg-white/[0.015] lg:hidden"
                  >
                    {/* Name + threat + chevron */}
                    <div className="flex items-center gap-3">
                      <span className="w-5 shrink-0 text-[14px] font-semibold tabular-nums text-ink-3">
                        {i + 1}
                      </span>
                      <span
                        className="flex size-10 shrink-0 items-center justify-center rounded-xl border text-[13px] font-bold tracking-tight"
                        style={{
                          background: `${color}14`,
                          borderColor: `${color}33`,
                          color,
                        }}
                      >
                        {c.logo}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[14.5px] font-semibold tracking-tight text-ink">
                          {c.name}
                        </p>
                        <p className="mt-0.5 text-[12px] text-ink-3">{c.type}</p>
                      </div>
                      <Badge tone={tone} dot>
                        {c.threatLevel}
                      </Badge>
                      <ChevronDown
                        size={18}
                        className={cn(
                          "shrink-0 text-ink-3 transition-transform duration-300",
                          open && "rotate-180"
                        )}
                      />
                    </div>

                    {/* Win-rate bar full width */}
                    <div>
                      <div className="mb-1 flex items-baseline justify-between">
                        <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-4">
                          Win rate vs. us
                        </span>
                        <span className="flex items-baseline gap-0.5">
                          <CountUp
                            value={c.winRateVsUs}
                            className="text-[15px] font-semibold tabular-nums text-ink"
                          />
                          <span className="text-[11px] text-ink-3">%</span>
                        </span>
                      </div>
                      <Progress value={c.winRateVsUs} tone={progressTone} height={5} />
                    </div>

                    {/* Compact 2-col stat grid */}
                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="rounded-lg border border-line bg-white/[0.015] px-3 py-2">
                        <p className="text-[10.5px] font-medium uppercase tracking-[0.1em] text-ink-4">
                          Deals
                        </p>
                        <p className="mt-0.5 text-[14px] font-semibold tabular-nums text-ink-2">
                          {c.dealsContested}
                        </p>
                      </div>
                      <div className="rounded-lg border border-line bg-white/[0.015] px-3 py-2">
                        <p className="text-[10.5px] font-medium uppercase tracking-[0.1em] text-ink-4">
                          Avg disc.
                        </p>
                        <p className="mt-0.5 text-[14px] font-semibold tabular-nums text-ink-2">
                          {c.avgDiscount}%
                        </p>
                      </div>
                    </div>
                  </button>

                  {/* Expanded battlecard */}
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-line bg-white/[0.012] px-4 py-4 lg:px-5 lg:py-5">
                          <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_1fr_1.3fr] lg:gap-6">
                            {/* Strengths */}
                            <div>
                              <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.13em] text-emerald">
                                Their strengths
                              </p>
                              <ul className="flex flex-col gap-2">
                                {c.strengths.map((s) => (
                                  <li
                                    key={s}
                                    className="flex gap-2 text-[12.5px] leading-snug text-ink-2"
                                  >
                                    <span className="mt-1.5 size-1 shrink-0 rounded-full bg-emerald/70" />
                                    {s}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Weaknesses */}
                            <div>
                              <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.13em] text-rose">
                                Their weaknesses
                              </p>
                              <ul className="flex flex-col gap-2">
                                {c.weaknesses.map((w) => (
                                  <li
                                    key={w}
                                    className="flex gap-2 text-[12.5px] leading-snug text-ink-2"
                                  >
                                    <span className="mt-1.5 size-1 shrink-0 rounded-full bg-rose/70" />
                                    {w}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Playbook battlecard */}
                            <div className="rounded-xl border border-lin/20 bg-lin/[0.05] p-4">
                              <div className="mb-3 flex items-center gap-2">
                                <Swords size={14} className="text-lin-bright" strokeWidth={2.25} />
                                <p className="text-[12.5px] font-semibold tracking-tight text-ink">
                                  {c.playbook.title}
                                </p>
                              </div>
                              <ol className="flex flex-col gap-2.5">
                                {c.playbook.moves.map((m, mi) => (
                                  <li key={m} className="flex gap-2.5">
                                    <span className="flex size-5 shrink-0 items-center justify-center rounded-md bg-lin/15 text-[11px] font-bold tabular-nums text-lin-bright">
                                      {mi + 1}
                                    </span>
                                    <span className="text-[12.5px] leading-snug text-ink-2">
                                      {m}
                                    </span>
                                  </li>
                                ))}
                              </ol>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Card>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>

      {/* ── Heatmap + Pricing intel ─────────────────────────────────── */}
      <div className="mt-8 grid grid-cols-1 gap-4 lg:mt-10 lg:gap-5 xl:grid-cols-5">
        <Reveal className="xl:col-span-3">
          <Card className="h-full p-4 lg:p-5">
            <SectionLabel
              icon={<Target size={14} />}
              action={<span className="text-[12px] text-ink-3">Vertical × competitor</span>}
            >
              Win-Rate Heatmap
            </SectionLabel>
            <p className="-mt-1.5 mb-4 text-[12.5px] text-ink-3">
              Where Lauren wins — and where we&apos;re exposed — by segment.
            </p>
            <Heatmap />
          </Card>
        </Reveal>

        {/* Pricing intel */}
        <Reveal className="xl:col-span-2" delay={0.08}>
          <Card className="h-full p-4 lg:p-5">
            <SectionLabel icon={<Tag size={14} />}>Pricing Intelligence</SectionLabel>
            <p className="-mt-1.5 mb-4 text-[12.5px] text-ink-3">
              Observed discounting behavior by rival.
            </p>
            <Stagger className="flex flex-col gap-2.5">
              {pricingIntel.map((p) => (
                <StaggerItem key={`${p.competitor}-${p.product}`}>
                  <div className="rounded-xl border border-line bg-white/[0.015] p-3.5 transition-colors hover:border-line-strong">
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[13.5px] font-semibold tracking-tight text-ink">
                          {p.competitor}
                        </span>
                        <span className="text-[12px] text-ink-3">· {p.product}</span>
                      </div>
                      <Badge tone="amber">{p.typicalDiscount}</Badge>
                    </div>
                    <p className="text-[12px] leading-snug text-ink-3">{p.note}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </Card>
        </Reveal>
      </div>

      {/* ── Recommended plays ───────────────────────────────────────── */}
      <div className="mt-8 lg:mt-10">
        <SectionLabel
          icon={<Zap size={14} />}
          action={
            <span className="flex items-center gap-1.5 text-[12px] text-lin-bright">
              <span className="size-1.5 rounded-full bg-lin shadow-[0_0_8px_rgba(124,108,255,0.9)]" />
              LIN assessment
            </span>
          }
        >
          Recommended Plays
        </SectionLabel>

        <Stagger className="grid grid-cols-1 gap-3 lg:grid-cols-3 lg:gap-4">
          {plays.map((p) => (
            <StaggerItem key={p.title}>
              <Card hover className="flex h-full flex-col p-4 lg:p-5">
                <div className="mb-4 flex items-center justify-between">
                  <span className="flex size-9 items-center justify-center rounded-xl border border-line bg-white/[0.03]">
                    <p.icon size={16} className="text-ink-2" strokeWidth={2} />
                  </span>
                  <Badge tone={p.tone}>{p.metric}</Badge>
                </div>
                <h3 className="mb-2 text-[15px] font-semibold tracking-tight text-ink">
                  {p.title}
                </h3>
                <p className="text-[13px] leading-relaxed text-ink-3">{p.body}</p>
              </Card>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </div>
  );
}
