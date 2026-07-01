"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Sparkles,
  Clock,
  Users,
  ShieldCheck,
  Swords,
  FileText,
  FlaskConical,
  ListChecks,
  Award,
  TrendingUp,
  CalendarClock,
  RefreshCw,
  CircleDot,
  CheckCircle2,
  MapPin,
  Building2,
} from "lucide-react";
import type {
  Customer,
  TimelineEvent,
  DecisionMaker,
} from "@/lib/data/customers";
import { healthMeta } from "@/lib/data/customers";
import { Badge, type BadgeTone } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { ScoreRing } from "@/components/ui/score-ring";
import { CountUp } from "@/components/ui/count-up";
import { Spotlight } from "@/components/ui/spotlight";
import { Sparkline } from "@/components/ui/sparkline";
import { Progress } from "@/components/ui/progress";
import { LinOrb } from "@/components/brand/logo";
import { SectionLabel } from "@/components/shared/page-header";
import { Reveal, Stagger, StaggerItem } from "@/components/shared/reveal";
import { inr, cn } from "@/lib/utils";

/* ── token maps ─────────────────────────────────────────────── */

const signalToneToBadge: Record<string, BadgeTone> = {
  emerald: "emerald",
  amber: "amber",
  rose: "rose",
  lin: "lin",
};

const timelineTone: Record<
  TimelineEvent["type"],
  { color: string; label: string; tone: BadgeTone }
> = {
  meeting: { color: "#5b9bff", label: "Meeting", tone: "blue" },
  deal: { color: "#34d399", label: "Deal", tone: "emerald" },
  renewal: { color: "#7c6cff", label: "Renewal", tone: "lin" },
  support: { color: "#34d6f0", label: "Support", tone: "cyan" },
  alert: { color: "#fb7185", label: "Alert", tone: "rose" },
  milestone: { color: "#fbbf24", label: "Milestone", tone: "amber" },
};

const influenceTone: Record<DecisionMaker["influence"], BadgeTone> = {
  Champion: "emerald",
  "Economic Buyer": "lin",
  "Technical Buyer": "blue",
  Influencer: "cyan",
  Detractor: "rose",
};

const sentimentColor: Record<DecisionMaker["sentiment"], string> = {
  positive: "#34d399",
  neutral: "#fbbf24",
  negative: "#fb7185",
};

const riskTone: Record<string, BadgeTone> = {
  Low: "emerald",
  Medium: "amber",
  High: "rose",
};

const priorityTone: Record<string, BadgeTone> = {
  High: "rose",
  Medium: "amber",
  Low: "neutral",
};

const pocTone: Record<string, BadgeTone> = {
  Live: "lin",
  Won: "emerald",
  Scheduled: "blue",
};

const compTone: Record<string, BadgeTone> = {
  Incumbent: "rose",
  Challenger: "amber",
  Displaced: "neutral",
};

/* ── small primitives ───────────────────────────────────────── */

function Panel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("card-surface rounded-2xl p-5", className)}>
      {children}
    </div>
  );
}

/* ── main ───────────────────────────────────────────────────── */

export function CustomerDetail({ customer: c }: { customer: Customer }) {
  const meta = healthMeta[c.health];
  const trendDelta = c.trend[c.trend.length - 1] - c.trend[0];

  // Synthetic relationship-health sub-scores derived from the data so the
  // breakdown feels grounded (purely presentational).
  const breakdown = [
    { label: "Engagement", value: Math.min(98, c.healthScore + 6), tone: "lin" as const },
    { label: "Commercial momentum", value: Math.min(96, Math.round(c.healthScore * 0.92) + 8), tone: "emerald" as const },
    { label: "Sponsor strength", value: Math.max(28, c.healthScore - 9), tone: c.healthScore >= 70 ? ("lin" as const) : ("amber" as const) },
    { label: "Competitive pressure", value: Math.min(92, 100 - c.healthScore + 18), tone: "rose" as const },
  ];

  return (
    <div>
      {/* Back link */}
      <Reveal>
        <Link
          href="/customers"
          className="group mb-5 inline-flex items-center gap-1.5 text-[13px] text-ink-3 transition-colors hover:text-ink-2"
        >
          <ArrowLeft
            size={15}
            className="transition-transform duration-200 group-hover:-translate-x-0.5"
          />
          All accounts
        </Link>
      </Reveal>

      {/* ── Hero ─────────────────────────────────────────────── */}
      <Reveal y={18}>
        <Spotlight className="rounded-3xl">
        <div className="card-surface relative overflow-hidden rounded-3xl p-5 sm:p-8">
          <div
            className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full opacity-40 blur-3xl"
            style={{ backgroundColor: meta.color }}
          />
          <div className="dot-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_65%)]" />

          <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4 lg:gap-5">
              <div
                className="grid size-14 shrink-0 place-items-center rounded-2xl border border-white/12 bg-gradient-to-br from-white/[0.1] to-white/[0.02] text-[20px] font-semibold tracking-tight text-ink lg:size-[72px] lg:text-[24px]"
                style={{
                  boxShadow: `inset 0 0 0 1px rgba(255,255,255,0.05), 0 0 40px -12px ${meta.color}`,
                }}
              >
                {c.logo}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-ink lg:text-[28px]">
                    {c.name}
                  </h1>
                  <Badge tone={c.tier === "Strategic" ? "lin" : "neutral"}>
                    {c.tier}
                  </Badge>
                </div>
                <p className="mt-1 text-[13px] text-ink-3">{c.legal}</p>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] text-ink-3">
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 size={13} className="text-ink-4" />
                    {c.vertical}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users size={13} className="text-ink-4" />
                    {c.accountOwner}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={13} className="text-ink-4" />
                    {c.region}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock size={13} className="text-ink-4" />
                    Customer since {c.since}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {c.signals.map((s) => (
                    <Badge key={s.label} tone={signalToneToBadge[s.tone]} dot>
                      {s.label}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            {/* Health display */}
            <div className="flex shrink-0 items-center gap-4 rounded-2xl border border-line bg-white/[0.02] px-4 py-4 lg:gap-5 lg:px-6">
              <ScoreRing
                value={c.healthScore}
                size={104}
                stroke={8}
                tone={meta.tone === "lin" ? "lin" : meta.tone}
                sublabel="health"
              />
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-ink-4">
                  Relationship
                </p>
                <p
                  className="mt-1 text-[18px] font-semibold tracking-tight"
                  style={{ color: meta.color }}
                >
                  {meta.label}
                </p>
                <p className="mt-2 inline-flex items-center gap-1.5 text-[12px] text-ink-3">
                  <TrendingUp
                    size={13}
                    className={trendDelta >= 0 ? "text-emerald" : "text-rose"}
                  />
                  <span className={trendDelta >= 0 ? "text-emerald" : "text-rose"}>
                    {trendDelta >= 0 ? "+" : ""}
                    {trendDelta}
                  </span>
                  <span className="text-ink-4">last 9 qtrs</span>
                </p>
              </div>
            </div>
          </div>
        </div>
        </Spotlight>
      </Reveal>

      {/* ── Two-column layout ────────────────────────────────── */}
      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-6">
        {/* MAIN COLUMN */}
        <div className="space-y-6 lg:col-span-2 lg:space-y-8">
          {/* AI summary */}
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-lin/20 bg-gradient-to-b from-lin/[0.07] to-transparent">
              <div className="flex items-center gap-2.5 border-b border-lin/15 bg-lin/[0.06] px-5 py-3">
                <LinOrb size={20} />
                <span className="text-[12px] font-semibold tracking-tight text-ink">
                  LIN Account Synthesis
                </span>
                <span className="ml-auto inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.14em] text-lin-bright">
                  <Sparkles size={12} />
                  AI generated
                </span>
              </div>
              <div className="px-5 py-5">
                <p className="text-[14.5px] leading-relaxed text-ink-2">
                  {c.summary}
                </p>
                <p className="mt-3.5 text-[11px] text-ink-4">
                  Synthesized from {c.timeline.length} recent interactions,{" "}
                  {c.decisionMakers.length} stakeholders, and live OEM signals.
                </p>
              </div>
            </div>
          </Reveal>

          {/* KPI row */}
          <Stagger className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              { label: "Lifetime Value", value: inr(c.lifetimeValue) },
              { label: "ARR", value: inr(c.arr) },
              { label: "Open Pipeline", value: inr(c.openPipeline) },
              { label: "NPS", value: String(c.nps), count: c.nps, accent: true },
            ].map((k) => (
              <StaggerItem key={k.label}>
                <div className="card-surface rounded-2xl p-4">
                  <p className="text-[10.5px] uppercase tracking-[0.12em] text-ink-4">
                    {k.label}
                  </p>
                  <p
                    className={cn(
                      "mt-2 tnum text-[20px] font-semibold tracking-tight",
                      k.accent ? "text-lin-bright" : "text-ink"
                    )}
                  >
                    {k.count !== undefined ? <CountUp value={k.count} /> : k.value}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          {/* Timeline */}
          <section>
            <SectionLabel icon={<Clock size={14} />}>
              Relationship Timeline
            </SectionLabel>
            <Panel>
              <Stagger className="relative">
                <span className="absolute left-[5px] top-1.5 bottom-1.5 w-px bg-line" />
                <div className="space-y-5">
                  {c.timeline.map((e) => {
                    const t = timelineTone[e.type];
                    return (
                      <StaggerItem key={`${e.date}-${e.title}`}>
                        <div className="relative pl-6">
                          <span
                            className="absolute left-0 top-1.5 size-[11px] rounded-full ring-4 ring-surface"
                            style={{
                              backgroundColor: t.color,
                              boxShadow: `0 0 10px ${t.color}99`,
                            }}
                          />
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[13px] font-semibold tracking-tight text-ink">
                              {e.title}
                            </span>
                            <Badge tone={t.tone}>{t.label}</Badge>
                            <span className="ml-auto text-[11px] tnum text-ink-4">
                              {e.date}
                            </span>
                          </div>
                          <p className="mt-1 text-[13px] leading-relaxed text-ink-3">
                            {e.detail}
                          </p>
                          <p className="mt-1.5 text-[11px] text-ink-4">
                            {e.owner}
                          </p>
                        </div>
                      </StaggerItem>
                    );
                  })}
                </div>
              </Stagger>
            </Panel>
          </section>

          {/* Decision makers */}
          <section>
            <SectionLabel icon={<Users size={14} />}>
              Decision Makers
            </SectionLabel>
            <Stagger className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {c.decisionMakers.map((d) => (
                <StaggerItem key={d.name}>
                  <div className="card-surface flex h-full items-start gap-3 rounded-2xl p-4">
                    <div className="relative">
                      <Avatar name={d.name} size="lg" />
                      <span
                        className="absolute -bottom-0.5 -right-0.5 size-3.5 rounded-full border-2 border-surface"
                        style={{ backgroundColor: sentimentColor[d.sentiment] }}
                        title={`${d.sentiment} sentiment`}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13.5px] font-semibold tracking-tight text-ink">
                        {d.name}
                      </p>
                      <p className="truncate text-[12px] text-ink-3">{d.role}</p>
                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <Badge tone={influenceTone[d.influence]}>
                          {d.influence}
                        </Badge>
                        <span className="shrink-0 text-[11px] text-ink-4">
                          {d.lastTouch}
                        </span>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </section>

          {/* Competitors */}
          <section>
            <SectionLabel icon={<Swords size={14} />}>
              Competitive Landscape
            </SectionLabel>
            <Panel>
              <div className="space-y-4">
                {c.competitors.map((comp) => (
                  <div key={comp.name}>
                    <div className="mb-1.5 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="text-[13px] font-medium text-ink">
                          {comp.name}
                        </span>
                        <Badge tone={compTone[comp.status]}>{comp.status}</Badge>
                      </div>
                      <span className="tnum text-[12px] text-ink-3">
                        {comp.threat}% threat
                      </span>
                    </div>
                    <Progress
                      value={comp.threat}
                      tone={
                        comp.threat >= 60
                          ? "rose"
                          : comp.threat >= 35
                          ? "amber"
                          : "neutral"
                      }
                      height={5}
                    />
                  </div>
                ))}
              </div>
            </Panel>
          </section>

          {/* Case studies */}
          <section>
            <SectionLabel icon={<Award size={14} />}>
              Proof Points · Internal Case Studies
            </SectionLabel>
            <Stagger className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {c.caseStudies.map((cs) => (
                <StaggerItem key={cs.title}>
                  <div className="card-surface flex h-full flex-col rounded-2xl p-4">
                    <div className="flex items-center gap-1.5">
                      <Badge tone="neutral">{cs.vertical}</Badge>
                      <Badge tone="lin">{cs.oem}</Badge>
                    </div>
                    <p className="mt-3 text-[13.5px] font-semibold tracking-tight text-ink">
                      {cs.title}
                    </p>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-3">
                      {cs.outcome}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </section>

          {/* Proposals */}
          <section>
            <SectionLabel icon={<FileText size={14} />}>
              Previous Proposals
            </SectionLabel>
            <Panel className="p-0">
              <div className="divide-y divide-line">
                {c.proposals.map((p) => (
                  <div
                    key={p.title}
                    className="flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-white/[0.02]"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-medium text-ink">
                        {p.title}
                      </p>
                      <p className="mt-0.5 text-[11px] text-ink-4">{p.date}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      <Badge tone="neutral">{p.stage}</Badge>
                      <span className="tnum text-[13px] font-semibold text-ink">
                        {inr(p.value)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </Panel>
          </section>

          {/* POCs */}
          <section>
            <SectionLabel icon={<FlaskConical size={14} />}>
              Proofs of Concept
            </SectionLabel>
            <Stagger className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {c.pocs.map((p) => (
                <StaggerItem key={p.title}>
                  <div className="card-surface flex h-full items-start justify-between gap-3 rounded-2xl p-4">
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold tracking-tight text-ink">
                        {p.title}
                      </p>
                      <p className="mt-1 text-[12px] text-ink-3">{p.oem}</p>
                      <p className="mt-2 text-[11px] text-ink-4">
                        Owner · {p.owner}
                      </p>
                    </div>
                    <Badge tone={pocTone[p.status]} dot>
                      {p.status}
                    </Badge>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </section>
        </div>

        {/* RIGHT RAIL */}
        <div className="space-y-6 lg:space-y-8">
          {/* Relationship health breakdown */}
          <section>
            <SectionLabel icon={<ShieldCheck size={14} />}>
              Relationship Health
            </SectionLabel>
            <Panel>
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.12em] text-ink-4">
                    9-quarter trend
                  </p>
                  <p
                    className="mt-1 text-[16px] font-semibold tracking-tight"
                    style={{ color: meta.color }}
                  >
                    {c.healthScore}
                    <span className="ml-1 text-[12px] font-normal text-ink-4">
                      / 100
                    </span>
                  </p>
                </div>
                <Sparkline
                  data={c.trend}
                  width={120}
                  height={40}
                  color={meta.color}
                />
              </div>
              <div className="space-y-3.5 border-t border-line pt-4">
                {breakdown.map((b) => (
                  <div key={b.label}>
                    <div className="mb-1.5 flex items-center justify-between">
                      <span className="text-[12px] text-ink-2">{b.label}</span>
                      <span className="tnum text-[12px] text-ink-3">
                        {b.value}
                      </span>
                    </div>
                    <Progress value={b.value} tone={b.tone} height={5} />
                  </div>
                ))}
              </div>
            </Panel>
          </section>

          {/* Renewals */}
          <section>
            <SectionLabel icon={<RefreshCw size={14} />}>Renewals</SectionLabel>
            <Stagger className="space-y-3">
              {c.renewals.map((r) => (
                <StaggerItem key={r.product}>
                  <div className="card-surface rounded-2xl p-4">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-[13px] font-semibold tracking-tight text-ink">
                        {r.product}
                      </p>
                      <Badge tone={riskTone[r.risk]}>{r.risk}</Badge>
                    </div>
                    <p className="mt-1 text-[12px] text-ink-3">{r.oem}</p>
                    <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
                      <span className="inline-flex items-center gap-1.5 text-[11.5px] text-ink-3">
                        <CalendarClock size={13} className="text-ink-4" />
                        {r.date}
                        {r.auto && (
                          <span className="inline-flex items-center gap-1 text-emerald">
                            <RefreshCw size={11} />
                            Auto
                          </span>
                        )}
                      </span>
                      <span className="tnum text-[13px] font-semibold text-ink">
                        {inr(r.value)}
                      </span>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </section>

          {/* Action items — checklist */}
          <section>
            <SectionLabel icon={<ListChecks size={14} />}>
              Open Action Items
            </SectionLabel>
            <Panel className="p-0">
              <div className="divide-y divide-line">
                {c.actionItems.map((a) => (
                  <div
                    key={a.task}
                    className="group flex items-start gap-3 px-4 py-3.5 transition-colors hover:bg-white/[0.02]"
                  >
                    <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-[5px] border border-line-strong bg-white/[0.02] transition-colors group-hover:border-lin/50">
                      <CheckCircle2
                        size={11}
                        className="text-transparent transition-colors group-hover:text-lin-bright"
                      />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[12.5px] leading-snug text-ink-2">
                        {a.task}
                      </p>
                      <div className="mt-1.5 flex items-center gap-2 text-[11px] text-ink-4">
                        <span>{a.owner}</span>
                        <span>·</span>
                        <span>Due {a.due}</span>
                        <Badge tone={priorityTone[a.priority]} className="ml-auto">
                          {a.priority}
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Panel>
          </section>

          {/* Internal experts */}
          <section>
            <SectionLabel icon={<CircleDot size={14} />}>
              Bring In · Internal Experts
            </SectionLabel>
            <Stagger className="space-y-3">
              {c.experts.map((e) => (
                <StaggerItem key={e.name + e.role}>
                  <div className="card-surface flex items-center gap-3 rounded-2xl p-4">
                    <Avatar name={e.name} size="md" />
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-semibold tracking-tight text-ink">
                        {e.name}
                      </p>
                      <p className="truncate text-[11.5px] text-ink-3">
                        {e.role}
                      </p>
                      <p className="mt-1 truncate text-[11px] text-lin-bright">
                        {e.expertise}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </section>
        </div>
      </div>
    </div>
  );
}
