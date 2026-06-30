"use client";

import { motion } from "framer-motion";
import type { Block } from "@/lib/data/copilot";
import { Avatar } from "@/components/ui/avatar";
import { Badge, type BadgeTone } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  Check,
  AlertTriangle,
  Target,
  CalendarClock,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  FileText,
  ArrowUpRight,
  Swords,
  Quote,
} from "lucide-react";

const toneText: Record<string, string> = {
  lin: "text-lin-bright",
  emerald: "text-emerald",
  amber: "text-amber",
  rose: "text-rose",
  cyan: "text-cyan",
};
const toneDot: Record<string, string> = {
  lin: "bg-lin",
  emerald: "bg-emerald",
  amber: "bg-amber",
  rose: "bg-rose",
  cyan: "bg-cyan",
};
const toneBg: Record<string, string> = {
  lin: "bg-lin/12 text-lin-bright",
  emerald: "bg-emerald/12 text-emerald",
  amber: "bg-amber/12 text-amber",
  rose: "bg-rose/12 text-rose",
  cyan: "bg-cyan/12 text-cyan",
};

/** Minimal bold parser for **text**. */
function RichText({ body }: { body: string }) {
  const parts = body.split(/(\*\*[^*]+\*\*)/g);
  return (
    <p className="text-[14.5px] leading-relaxed text-ink-2">
      {parts.map((p, i) =>
        p.startsWith("**") && p.endsWith("**") ? (
          <strong key={i} className="font-semibold text-ink">
            {p.slice(2, -2)}
          </strong>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </p>
  );
}

function Panel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("card-surface overflow-hidden rounded-2xl", className)}>{children}</div>
  );
}

function PanelHead({ icon, title, accent }: { icon: React.ReactNode; title: string; accent?: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-line px-4 py-3">
      <span className={cn("grid size-6 place-items-center rounded-md", accent ?? "bg-white/[0.05] text-ink-2")}>
        {icon}
      </span>
      <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-ink-2">{title}</span>
    </div>
  );
}

function threatTone(t: string): BadgeTone {
  return t === "Critical" ? "rose" : t === "High" ? "amber" : t === "Moderate" ? "lin" : "emerald";
}
function riskTone(t: string): BadgeTone {
  return t === "High" ? "rose" : t === "Medium" ? "amber" : "emerald";
}

export function BlockView({ block }: { block: Block }) {
  switch (block.kind) {
    case "text":
      return <RichText body={block.body} />;

    case "stats":
      return (
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {block.items.map((s) => (
            <div key={s.label} className="card-surface rounded-xl px-4 py-3">
              <p className="text-[10.5px] font-medium uppercase tracking-[0.1em] text-ink-3">{s.label}</p>
              <p className={cn("tnum mt-1 text-[18px] font-semibold tracking-tight", s.tone ? toneText[s.tone] : "text-ink")}>
                {s.value}
              </p>
            </div>
          ))}
        </div>
      );

    case "meetingPrep":
      return (
        <Panel>
          <div className="flex items-center gap-3 border-b border-line bg-gradient-to-r from-lin/[0.08] to-transparent px-4 py-3.5">
            <div className="grid size-10 place-items-center rounded-xl bg-white/[0.06] text-[12px] font-semibold text-ink">
              {block.logo}
            </div>
            <div className="flex-1">
              <p className="text-[14px] font-semibold text-ink">{block.customer}</p>
              <p className="flex items-center gap-1.5 text-[12px] text-ink-3">
                <CalendarClock size={12} /> {block.when}
              </p>
            </div>
          </div>
          <div className="space-y-4 p-4">
            <div className="flex flex-wrap gap-2">
              {block.attendees.map((a) => (
                <div key={a.name} className="flex items-center gap-2 rounded-full border border-line bg-white/[0.02] py-1 pl-1 pr-3">
                  <Avatar name={a.name} size="sm" />
                  <div className="leading-tight">
                    <p className="text-[12px] font-medium text-ink">{a.name}</p>
                    <p className="text-[10.5px] text-ink-3">{a.role}</p>
                  </div>
                  <span className={cn("size-1.5 rounded-full", a.sentiment === "positive" ? "bg-emerald" : a.sentiment === "negative" ? "bg-rose" : "bg-amber")} />
                </div>
              ))}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-3">Talking points</p>
                <ul className="space-y-1.5">
                  {block.talkingPoints.map((t) => (
                    <li key={t} className="flex items-start gap-2 text-[12.5px] text-ink-2">
                      <Check size={13} className="mt-0.5 shrink-0 text-emerald" /> {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-3">Watch-outs</p>
                <ul className="space-y-1.5">
                  {block.landmines.map((t) => (
                    <li key={t} className="flex items-start gap-2 text-[12.5px] text-ink-2">
                      <AlertTriangle size={13} className="mt-0.5 shrink-0 text-amber" /> {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="flex items-start gap-2.5 rounded-xl bg-lin/[0.08] p-3.5 ring-1 ring-lin/15">
              <Target size={16} className="mt-0.5 shrink-0 text-lin-bright" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-lin-bright">The ask</p>
                <p className="mt-0.5 text-[13px] text-ink">{block.ask}</p>
              </div>
            </div>
          </div>
        </Panel>
      );

    case "timeline":
      return (
        <Panel>
          <PanelHead icon={<CalendarClock size={13} />} title="Timeline" />
          <div className="p-4">
            <div className="space-y-0">
              {block.events.map((e, i) => (
                <div key={i} className="flex gap-3.5">
                  <div className="flex flex-col items-center">
                    <span className={cn("mt-1 size-2.5 rounded-full ring-4 ring-surface", toneDot[e.tone])} />
                    {i !== block.events.length - 1 && <span className="my-1 w-px flex-1 bg-line" />}
                  </div>
                  <div className={cn("flex-1", i !== block.events.length - 1 && "pb-4")}>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-medium tnum text-ink-3">{e.date}</span>
                      <span className="text-[13px] font-medium text-ink">{e.title}</span>
                    </div>
                    <p className="text-[12px] text-ink-3">{e.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Panel>
      );

    case "people":
      return (
        <Panel>
          <PanelHead icon={<Sparkles size={13} className="text-lin-bright" />} title={block.title} accent="bg-lin/12 text-lin-bright" />
          <div className="divide-y divide-line">
            {block.people.map((p) => (
              <div key={p.name} className="flex items-center gap-3 px-4 py-3">
                <Avatar name={p.name} size="md" />
                <div className="flex-1">
                  <p className="text-[13px] font-medium text-ink">{p.name}</p>
                  <p className="text-[11.5px] text-ink-3">{p.role}</p>
                </div>
                <Badge tone={p.tone as BadgeTone}>{p.tag}</Badge>
              </div>
            ))}
          </div>
        </Panel>
      );

    case "competitors":
      return (
        <Panel>
          <PanelHead icon={<Swords size={13} />} title="Competitive threats" />
          <div className="divide-y divide-line">
            {block.rows.map((r) => (
              <div key={r.name} className="px-4 py-3">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-medium text-ink">{r.name}</span>
                  <div className="flex items-center gap-2.5">
                    <span className="tnum text-[13px] font-semibold text-ink-2">{r.winRate}%</span>
                    <Badge tone={threatTone(r.threat)}>{r.threat}</Badge>
                  </div>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                  <div className="h-full rounded-full bg-gradient-to-r from-rose to-amber" style={{ width: `${r.winRate}%` }} />
                </div>
                <p className="mt-1.5 text-[11.5px] text-ink-3">{r.note}</p>
              </div>
            ))}
          </div>
        </Panel>
      );

    case "renewals":
      return (
        <Panel>
          <PanelHead icon={<RefreshCw size={13} />} title="Renewals" />
          <div className="divide-y divide-line">
            {block.rows.map((r, i) => (
              <div key={i} className="flex items-center gap-3 px-4 py-3">
                <div className="grid size-8 place-items-center rounded-lg bg-white/[0.04] text-[10px] font-semibold text-ink-2">
                  {r.customer.slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-medium text-ink">{r.product}</p>
                  <p className="text-[11.5px] text-ink-3">{r.customer}</p>
                </div>
                <span className="tnum text-[13px] font-semibold text-ink-2">{r.value}</span>
                <div className="w-20 text-right">
                  <Badge tone={riskTone(r.risk)}>{r.risk}</Badge>
                  <p className="mt-0.5 text-[10.5px] text-ink-4">{r.when}</p>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      );

    case "deals":
      return (
        <div className="space-y-2.5">
          {block.rows.map((d) => {
            const t = d.score >= 75 ? "emerald" : d.score >= 55 ? "amber" : "rose";
            return (
              <Panel key={d.name} className={cn("border-l-2", t === "rose" ? "border-l-rose/60" : t === "amber" ? "border-l-amber/60" : "border-l-emerald/60")}>
                <div className="flex items-center gap-4 p-4">
                  <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-white/[0.04]">
                    <span className={cn("tnum text-[18px] font-semibold", toneText[t])}>{d.score}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-[13.5px] font-medium text-ink">{d.name}</p>
                      <span className="text-[11px] text-ink-4">· {d.customer}</span>
                    </div>
                    <p className="mt-0.5 text-[12px] text-ink-3">{d.reason}</p>
                  </div>
                  <Badge tone={toneOfRec(d.rec)}>{d.rec}</Badge>
                </div>
              </Panel>
            );
          })}
        </div>
      );

    case "churn":
      return (
        <div className="space-y-2.5">
          {block.rows.map((c) => (
            <Panel key={c.customer} className="border-l-2 border-l-rose/50">
              <div className="p-4">
                <div className="flex items-center gap-3">
                  <div className={cn("grid size-9 place-items-center rounded-lg text-[11px] font-semibold", toneBg.rose)}>
                    {c.logo}
                  </div>
                  <div className="flex-1">
                    <p className="text-[13.5px] font-medium text-ink">{c.customer}</p>
                    <p className="text-[11px] text-ink-3">Churn risk index</p>
                  </div>
                  <div className="text-right">
                    <span className="tnum text-[17px] font-semibold text-rose">{c.score}</span>
                    <p className="text-[9.5px] uppercase tracking-wider text-ink-4">health</p>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {c.drivers.map((d) => (
                    <span key={d} className="rounded-md bg-rose/10 px-2 py-1 text-[10.5px] font-medium text-rose/90">
                      {d}
                    </span>
                  ))}
                </div>
                <div className="mt-3 flex items-start gap-2 rounded-lg bg-white/[0.03] p-2.5">
                  <ShieldAlert size={14} className="mt-0.5 shrink-0 text-lin-bright" />
                  <p className="text-[12px] text-ink-2"><span className="font-medium text-ink">Save play: </span>{c.action}</p>
                </div>
              </div>
            </Panel>
          ))}
        </div>
      );

    case "crossSell":
      return (
        <Panel>
          <PanelHead icon={<TrendingUp size={13} className="text-emerald" />} title="Cross-sell opportunities" accent="bg-emerald/12 text-emerald" />
          <div className="divide-y divide-line">
            {block.rows.map((r) => (
              <div key={r.customer + r.product} className="px-4 py-3.5">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[13.5px] font-medium text-ink">
                    {r.product} <span className="text-ink-4">→ {r.customer}</span>
                  </p>
                  <span className="tnum shrink-0 text-[13px] font-semibold text-emerald">{r.value}</span>
                </div>
                <p className="mt-1 text-[12px] text-ink-3">{r.rationale}</p>
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-[10px] uppercase tracking-wider text-ink-4">Confidence</span>
                  <div className="h-1 w-20 overflow-hidden rounded-full bg-white/[0.06]">
                    <div className="h-full rounded-full bg-gradient-to-r from-lin to-cyan" style={{ width: `${r.confidence}%` }} />
                  </div>
                  <span className="tnum text-[11px] font-semibold text-lin-bright">{r.confidence}%</span>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      );

    case "caseStudies":
      return (
        <div className="grid gap-2.5 sm:grid-cols-2">
          {block.rows.map((c) => (
            <Panel key={c.title}>
              <div className="p-4">
                <div className="mb-2 flex items-center gap-2">
                  <Quote size={14} className="text-lin-bright" />
                  <Badge tone="lin">{c.oem}</Badge>
                </div>
                <p className="text-[13px] font-medium text-ink">{c.title}</p>
                <p className="mt-1 text-[11.5px] text-ink-3">{c.outcome}</p>
              </div>
            </Panel>
          ))}
        </div>
      );

    case "recommendations":
      return (
        <Panel className="bg-gradient-to-b from-lin/[0.05] to-transparent">
          <PanelHead icon={<Sparkles size={13} className="text-lin-bright" />} title="LIN recommends" accent="bg-lin/12 text-lin-bright" />
          <div className="divide-y divide-line">
            {block.items.map((r) => (
              <div key={r.title} className="flex items-start gap-3 px-4 py-3.5">
                <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-lin/15 text-[10px] font-bold text-lin-bright">
                  ✦
                </span>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[13.5px] font-medium text-ink">{r.title}</p>
                    <span className="tnum shrink-0 text-[11px] font-semibold text-lin-bright">{r.confidence}%</span>
                  </div>
                  <p className="mt-0.5 text-[12px] leading-relaxed text-ink-3">{r.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      );

    case "sources":
      return (
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="flex items-center gap-1 text-[11px] font-medium text-ink-4">
            <FileText size={11} /> Sources
          </span>
          {block.items.map((s) => (
            <span key={s} className="flex items-center gap-1 rounded-md border border-line bg-white/[0.02] px-2 py-1 text-[11px] text-ink-3">
              {s}
              <ArrowUpRight size={10} className="text-ink-4" />
            </span>
          ))}
        </div>
      );
  }
}

function toneOfRec(rec: string): BadgeTone {
  if (rec.includes("Fight")) return "emerald";
  if (rec.includes("Walk")) return "rose";
  if (rec.includes("Caution")) return "amber";
  return "lin";
}

export function MarkerTrendIcon({ dir }: { dir: "up" | "down" | "flat" }) {
  if (dir === "up") return <TrendingUp size={12} className="text-rose" />;
  if (dir === "down") return <TrendingDown size={12} className="text-emerald" />;
  return <span className="text-ink-4">—</span>;
}

export function AnimatedBlock({ block, index }: { block: Block; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
    >
      <BlockView block={block} />
    </motion.div>
  );
}
