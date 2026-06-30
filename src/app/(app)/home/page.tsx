"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  user,
  priorities,
  meetings,
  renewals,
  attention,
  competitorAlerts,
  opportunities,
  aiRecommendations,
  learning,
  pulse,
} from "@/lib/data/home";
import { Icon } from "@/components/ui/icon";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { LinOrb } from "@/components/brand/logo";
import { Reveal, Stagger, StaggerItem } from "@/components/shared/reveal";
import { SectionLabel } from "@/components/shared/page-header";
import { inr, cn } from "@/lib/utils";
import {
  ArrowUpRight,
  Clock,
  Sparkles,
  RefreshCw,
  Swords,
  GraduationCap,
  TrendingUp,
  ChevronRight,
  Play,
} from "lucide-react";

const toneText = {
  lin: "text-lin-bright",
  rose: "text-rose",
  emerald: "text-emerald",
  amber: "text-amber",
} as const;

const toneBg = {
  lin: "bg-lin/12 text-lin-bright",
  rose: "bg-rose/12 text-rose",
  emerald: "bg-emerald/12 text-emerald",
  amber: "bg-amber/12 text-amber",
} as const;

function Tile({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="rounded-xl border border-line bg-white/[0.02] px-4 py-3">
      <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-3">{label}</p>
      <p className="tnum mt-1 text-[19px] font-semibold tracking-tight text-ink">{value}</p>
      {sub && <p className="text-[11px] text-ink-3">{sub}</p>}
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="space-y-8">
      {/* Greeting */}
      <Reveal>
        <div className="relative overflow-hidden rounded-2xl card-surface px-7 py-6">
          <div className="absolute -right-10 -top-16 size-64 rounded-full bg-lin/10 blur-3xl" />
          <div className="relative flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="text-[12px] font-medium text-ink-3">
                {new Date("2026-07-01").toLocaleDateString("en-IN", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                })}{" "}
                · {user.region}
              </p>
              <h1 className="mt-1 text-[30px] font-semibold tracking-[-0.02em] text-ink">
                Good morning, <span className="text-gradient-lin">{user.name}</span>
              </h1>
              <p className="mt-2 flex items-center gap-2 text-[13.5px] text-ink-2">
                <LinOrb size={16} />
                LIN has prepared your day — <span className="text-ink">3 priorities</span>, 1
                account needs you, and ₹3.6 Cr of new cross-sell surfaced overnight.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              <Tile label="Insights today" value={pulse.knowledgeContributions.toLocaleString("en-IN")} />
              <Tile label="Contributors" value={`${pulse.contributorsToday}`} sub="across Lauren" />
              <Tile label="Answered" value={`${pulse.questionsAnswered}`} sub="by LIN" />
              <Tile label="Hours saved" value={`${pulse.hoursReclaimed}`} sub="this week" />
            </div>
          </div>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* LEFT COLUMN */}
        <div className="space-y-7 lg:col-span-8">
          {/* Priorities */}
          <section>
            <SectionLabel icon={<Sparkles size={14} />} action={<span className="text-[11px] text-ink-3">Ranked by LIN</span>}>
              Today&apos;s Priorities
            </SectionLabel>
            <Stagger className="space-y-2.5">
              {priorities.map((p) => (
                <StaggerItem key={p.id}>
                  <motion.div
                    whileHover={{ y: -2 }}
                    className="card-surface card-hover group flex items-center gap-4 rounded-2xl p-4"
                  >
                    <div className={cn("grid size-11 shrink-0 place-items-center rounded-xl", toneBg[p.tone])}>
                      <Icon name={p.icon} size={18} strokeWidth={2} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="truncate text-[14.5px] font-medium text-ink">{p.title}</p>
                      </div>
                      <p className="mt-0.5 truncate text-[12.5px] text-ink-3">{p.context}</p>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-1.5">
                      <Badge tone={p.impact === "Critical" ? "rose" : p.tone === "emerald" ? "emerald" : "lin"}>
                        {p.impact}
                      </Badge>
                      <span className="flex items-center gap-1 text-[11px] text-ink-3">
                        <Clock size={11} /> {p.due}
                      </span>
                    </div>
                    <ChevronRight size={16} className="shrink-0 text-ink-4 transition-transform group-hover:translate-x-0.5 group-hover:text-ink-2" />
                  </motion.div>
                </StaggerItem>
              ))}
            </Stagger>
          </section>

          {/* Opportunities */}
          <section>
            <SectionLabel
              icon={<TrendingUp size={14} />}
              action={
                <Link href="/deals" className="flex items-center gap-1 text-[11px] text-lin-bright hover:text-lin">
                  Open Deal IQ <ArrowUpRight size={12} />
                </Link>
              }
            >
              Open Opportunities
            </SectionLabel>
            <div className="card-surface overflow-hidden rounded-2xl">
              {opportunities.map((o, i) => (
                <Link
                  href="/deals"
                  key={o.name}
                  className={cn(
                    "group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-white/[0.025]",
                    i !== opportunities.length - 1 && "border-b border-line"
                  )}
                >
                  <div className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/[0.04] text-[11px] font-semibold text-ink-2">
                    {o.customer.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13.5px] font-medium text-ink">{o.name}</p>
                    <p className="text-[12px] text-ink-3">{o.customer} · {o.stage}</p>
                  </div>
                  <span className="tnum hidden text-[13px] font-medium text-ink-2 sm:block">{inr(o.value)}</span>
                  <div className="flex items-center gap-2">
                    <div className="text-right">
                      <span
                        className={cn(
                          "tnum text-[15px] font-semibold",
                          o.score >= 85 ? "text-emerald" : o.score >= 70 ? "text-lin-bright" : "text-amber"
                        )}
                      >
                        {o.score}
                      </span>
                      <p className="text-[9.5px] uppercase tracking-wider text-ink-4">score</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* AI Recommendations */}
          <section>
            <SectionLabel icon={<LinOrb size={14} />}>AI Recommendations</SectionLabel>
            <Stagger className="grid gap-3 sm:grid-cols-1">
              {aiRecommendations.map((r) => (
                <StaggerItem key={r.id}>
                  <div className="card-surface card-hover group rounded-2xl p-4">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-lin/12">
                        <Sparkles size={15} className="text-lin-bright" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-[14px] font-medium text-ink">{r.title}</p>
                          {r.value > 0 && (
                            <span className="tnum shrink-0 text-[12.5px] font-semibold text-emerald">
                              +{inr(r.value)}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-[12.5px] leading-relaxed text-ink-3">{r.reason}</p>
                        <div className="mt-3 flex items-center gap-3">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10.5px] uppercase tracking-wider text-ink-4">Confidence</span>
                            <span className="tnum text-[11.5px] font-semibold text-lin-bright">{r.confidence}%</span>
                          </div>
                          <div className="h-1 w-24 overflow-hidden rounded-full bg-white/[0.06]">
                            <div className="h-full rounded-full bg-gradient-to-r from-lin to-cyan" style={{ width: `${r.confidence}%` }} />
                          </div>
                          <button className="ml-auto flex items-center gap-1 text-[12px] font-medium text-lin-bright opacity-0 transition-opacity group-hover:opacity-100">
                            Act on this <ArrowUpRight size={13} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </section>
        </div>

        {/* RIGHT RAIL */}
        <div className="space-y-7 lg:col-span-4">
          {/* Meetings */}
          <section>
            <SectionLabel icon={<Clock size={14} />}>Upcoming Meetings</SectionLabel>
            <div className="card-surface rounded-2xl p-2">
              {meetings.map((m, i) => (
                <div
                  key={m.id}
                  className={cn(
                    "flex gap-3 rounded-xl p-3 transition-colors hover:bg-white/[0.025]",
                    i !== meetings.length - 1 && "border-b border-line/60"
                  )}
                >
                  <div className="flex flex-col items-center">
                    <span className="tnum text-[13px] font-semibold text-ink">{m.time}</span>
                    <span className="mt-1 h-full w-px bg-line" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[13px] font-medium leading-tight text-ink">{m.title}</p>
                    <div className="mt-1.5 flex items-center gap-2">
                      <div className="flex -space-x-1.5">
                        {m.attendees.map((a) => (
                          <Avatar key={a} name={a} size="sm" className="ring-2 ring-surface" />
                        ))}
                      </div>
                      <Badge tone={m.type === "Recovery" ? "rose" : m.type === "Deal" ? "emerald" : "lin"}>
                        {m.type}
                      </Badge>
                    </div>
                    {m.prepReady ? (
                      <p className="mt-2 flex items-center gap-1 text-[11px] text-emerald">
                        <Sparkles size={11} /> LIN prep ready
                      </p>
                    ) : (
                      <Link href="/copilot" className="mt-2 flex items-center gap-1 text-[11px] text-lin-bright hover:underline">
                        <Sparkles size={11} /> Generate prep
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Customers needing attention */}
          <section>
            <SectionLabel icon={<Swords size={14} />}>Needs Attention</SectionLabel>
            <Stagger className="space-y-2.5">
              {attention.map((a) => (
                <StaggerItem key={a.customer}>
                  <Link
                    href={`/customers/${a.customer.toLowerCase().includes("icici") ? "icici" : "adani"}`}
                    className="card-surface card-hover group block rounded-2xl p-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className={cn("grid size-9 place-items-center rounded-lg text-[11px] font-semibold", toneBg[a.tone])}>
                        {a.logo}
                      </div>
                      <div className="flex-1">
                        <p className="text-[13.5px] font-medium text-ink">{a.customer}</p>
                        <p className="text-[11.5px] text-ink-3">{a.reason}</p>
                      </div>
                      <span className={cn("tnum text-[15px] font-semibold", toneText[a.tone])}>{a.health}</span>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
          </section>

          {/* Renewals */}
          <section>
            <SectionLabel icon={<RefreshCw size={14} />}>Renewals</SectionLabel>
            <div className="card-surface rounded-2xl p-4">
              <div className="space-y-3.5">
                {renewals.map((r) => (
                  <div key={r.customer + r.product}>
                    <div className="flex items-center justify-between">
                      <p className="text-[12.5px] font-medium text-ink">{r.customer}</p>
                      <span className="tnum text-[12.5px] font-semibold text-ink-2">{inr(r.value)}</span>
                    </div>
                    <div className="mt-0.5 flex items-center justify-between">
                      <p className="text-[11px] text-ink-3">{r.product}</p>
                      <Badge tone={r.risk === "High" ? "rose" : r.risk === "Medium" ? "amber" : "emerald"}>
                        {r.days} days
                      </Badge>
                    </div>
                    <Progress
                      className="mt-2"
                      height={4}
                      value={Math.max(8, 100 - r.days)}
                      tone={r.risk === "High" ? "rose" : r.risk === "Medium" ? "amber" : "emerald"}
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Competitor Alerts */}
          <section>
            <SectionLabel icon={<Swords size={14} />}>Competitor Alerts</SectionLabel>
            <Stagger className="space-y-2.5">
              {competitorAlerts.map((a) => (
                <StaggerItem key={a.id}>
                  <div className="card-surface rounded-2xl border-l-2 border-l-rose/60 p-4">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-[12px] font-semibold text-ink">
                        <span className="grid size-5 place-items-center rounded bg-white/[0.06] text-[9px] font-bold text-ink-2">
                          {a.competitor.slice(0, 2).toUpperCase()}
                        </span>
                        {a.competitor}
                      </span>
                      <span className="text-[10.5px] text-ink-4">{a.when}</span>
                    </div>
                    <p className="mt-2 text-[12.5px] font-medium leading-snug text-ink-2">{a.headline}</p>
                    <p className="mt-1 text-[11.5px] text-ink-3">{a.detail}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </section>
        </div>
      </div>

      {/* Learning suggestion — full width */}
      <Reveal>
        <div className="relative overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-lin/[0.08] via-surface to-surface p-6">
          <div className="absolute -right-8 -top-10 size-48 rounded-full bg-cyan/10 blur-3xl" />
          <div className="relative flex flex-wrap items-center gap-5">
            <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-lin/15 ring-1 ring-lin/25">
              <GraduationCap size={24} className="text-lin-bright" />
            </div>
            <div className="flex-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-lin-bright">
                Today&apos;s Learning Suggestion
              </p>
              <h3 className="mt-1.5 text-[18px] font-semibold tracking-tight text-ink">{learning.title}</h3>
              <p className="mt-1 max-w-2xl text-[13px] leading-relaxed text-ink-3">{learning.detail}</p>
              <p className="mt-2 text-[11.5px] text-ink-4">
                {learning.subtitle} · contributed by{" "}
                <span className="text-ink-2">{learning.contributedBy}</span>
              </p>
            </div>
            <button className="flex shrink-0 items-center gap-2 rounded-xl bg-white/[0.06] px-5 py-3 text-[13px] font-medium text-ink ring-1 ring-white/10 transition-colors hover:bg-white/[0.1]">
              <Play size={14} className="fill-current" /> Start · 5 min
            </button>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
