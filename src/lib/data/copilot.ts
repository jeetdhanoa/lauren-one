import type { LucideIcon } from "lucide-react";

export type Block =
  | { kind: "text"; body: string }
  | { kind: "stats"; items: { label: string; value: string; tone?: "lin" | "emerald" | "amber" | "rose" }[] }
  | { kind: "meetingPrep"; customer: string; logo: string; when: string; attendees: { name: string; role: string; sentiment: "positive" | "neutral" | "negative" }[]; talkingPoints: string[]; landmines: string[]; ask: string }
  | { kind: "timeline"; events: { date: string; title: string; detail: string; tone: "lin" | "emerald" | "amber" | "rose" }[] }
  | { kind: "people"; title: string; people: { name: string; role: string; tag: string; tone: "lin" | "emerald" | "amber" | "rose" }[] }
  | { kind: "competitors"; rows: { name: string; winRate: number; note: string; threat: "Critical" | "High" | "Moderate" | "Low" }[] }
  | { kind: "renewals"; rows: { customer: string; product: string; value: string; when: string; risk: "Low" | "Medium" | "High" }[] }
  | { kind: "deals"; intent: "avoid" | "pursue"; rows: { name: string; customer: string; score: number; rec: string; reason: string }[] }
  | { kind: "churn"; rows: { customer: string; logo: string; score: number; drivers: string[]; action: string }[] }
  | { kind: "crossSell"; rows: { customer: string; product: string; rationale: string; value: string; confidence: number }[] }
  | { kind: "caseStudies"; rows: { title: string; oem: string; outcome: string }[] }
  | { kind: "recommendations"; items: { title: string; detail: string; confidence: number }[] }
  | { kind: "sources"; items: string[] };

export interface CannedResponse {
  blocks: Block[];
}

export interface SuggestedPrompt {
  text: string;
  icon: string; // lucide name
  category: "Meetings" | "Relationships" | "Revenue" | "Competition" | "Risk";
}

export const suggestedPrompts: SuggestedPrompt[] = [
  { text: "Prepare me for tomorrow's HDFC meeting", icon: "CalendarCheck", category: "Meetings" },
  { text: "Summarize our relationship with ICICI", icon: "Building2", category: "Relationships" },
  { text: "Show renewals due this month", icon: "RefreshCw", category: "Revenue" },
  { text: "Which deals should we avoid?", icon: "ShieldAlert", category: "Risk" },
  { text: "Show customers likely to churn", icon: "TrendingDown", category: "Risk" },
  { text: "Recommend cross-sell opportunities", icon: "Sparkles", category: "Revenue" },
  { text: "What competitors are winning in BFSI?", icon: "Swords", category: "Competition" },
];

export interface FollowUp {
  label: string;
  ask?: string; // if set, re-queries LIN
  href?: string; // if set, navigates (connected workflow)
}

const KEYED: { match: string[]; answer: CannedResponse; summary: string }[] = [
  {
    match: ["hdfc", "meeting", "prepare", "tomorrow"],
    summary:
      "Tomorrow's HDFC QBR follow-up is a high-stakes moment on the ₹8.6 Cr branch expansion. Here's everything LIN pulled together — your champions, the Cisco landmine, and the one ask that moves the deal.",
    answer: {
      blocks: [
        {
          kind: "text",
          body:
            "Tomorrow's **HDFC Bank — QBR follow-up** (10:30) is the pivotal touch on the **₹8.6 Cr Branch Security Expansion**. The deal is in negotiation and Cisco is quietly lobbying the network team on SASE. Your goal: lock the OEM-funded commercial and neutralize the Cisco narrative.",
        },
        {
          kind: "meetingPrep",
          customer: "HDFC Bank",
          logo: "HD",
          when: "Tomorrow · 10:30 IST · 45 min",
          attendees: [
            { name: "Rajesh Iyer", role: "CISO · Champion", sentiment: "positive" },
            { name: "Sneha Kulkarni", role: "Lead Security Architect", sentiment: "positive" },
          ],
          talkingPoints: [
            "Phase 3 accelerates Zero Trust from 740 to all 1,100 branches",
            "Palo Alto has committed 8% co-funding + locked deal registration",
            "Reference the 40% incident reduction from the Axis Bank deployment",
            "Position best-of-breed Zero Trust vs. Cisco's bundle lock-in",
          ],
          landmines: [
            "Vikram Nair (Network) is evaluating Cisco Umbrella — don't let the meeting drift to network bundling",
            "Avoid re-opening the Cisco ISE renewal until Phase 3 is signed",
          ],
          ask: "Secure verbal sign-off on the OEM-funded BOM and a date for procurement kickoff.",
        },
        {
          kind: "people",
          title: "Bring the right expert",
          people: [
            { name: "Karan Mehta", role: "Principal Security Architect · Palo Alto Zero Trust", tag: "Recommended", tone: "lin" },
            { name: "Divya Raman", role: "CrowdStrike Alliance · co-funding", tag: "Backup", tone: "emerald" },
          ],
        },
        {
          kind: "timeline",
          events: [
            { date: "Jun 28", title: "Last QBR", detail: "Agreed to accelerate Phase 3 rollout", tone: "emerald" },
            { date: "Jun 21", title: "Proposal sent", detail: "₹8.6 Cr with Palo Alto co-funding", tone: "lin" },
            { date: "Jun 14", title: "Cisco SASE detected", detail: "Network team evaluating Umbrella", tone: "amber" },
          ],
        },
        { kind: "sources", items: ["HDFC Customer 360", "Deal IQ — Branch Expansion (Score 92)", "Cisco battlecard", "Axis Bank case study"] },
      ],
    },
  },
  {
    match: ["icici", "relationship", "summarize", "summary"],
    summary:
      "ICICI is a high-value but cooling strategic account. Strong CrowdStrike growth is masking real churn risk on the Fortinet line after your champion moved on. Here's the full picture.",
    answer: {
      blocks: [
        {
          kind: "text",
          body:
            "**ICICI Bank** is a Strategic BFSI account since 2018 — ₹28.6 Cr lifetime, ₹6.1 Cr ARR — now rated **Needs Attention (58)**. A growing CrowdStrike footprint is offsetting elevated churn risk on the Fortinet estate after your champion moved to Group Risk in March.",
        },
        {
          kind: "stats",
          items: [
            { label: "Health", value: "58 · Watch", tone: "amber" },
            { label: "ARR", value: "₹6.1 Cr", tone: "lin" },
            { label: "Open pipeline", value: "₹5.2 Cr", tone: "lin" },
            { label: "Churn risk", value: "Elevated", tone: "rose" },
          ],
        },
        {
          kind: "timeline",
          events: [
            { date: "Jun 24", title: "Churn signal raised", detail: "Engagement down 38% QoQ", tone: "rose" },
            { date: "Jun 12", title: "Renewal scoping", detail: "Budget pressure; exploring Fortinet direct", tone: "amber" },
            { date: "May 28", title: "CrowdStrike expansion", detail: "+4,000 endpoints in treasury & markets", tone: "emerald" },
            { date: "Apr 02", title: "Champion transition", detail: "Sponsor moved to Group Risk", tone: "amber" },
          ],
        },
        {
          kind: "people",
          title: "Key relationships",
          people: [
            { name: "Prakash Menon", role: "Head of InfoSec · Economic Buyer", tag: "Neutral", tone: "amber" },
            { name: "Sameer Joshi", role: "Network Security Lead", tag: "Detractor", tone: "rose" },
            { name: "Ritu Agarwal", role: "Deputy CISO", tag: "Influencer", tone: "lin" },
          ],
        },
        {
          kind: "recommendations",
          items: [
            { title: "Re-engage at CISO level this week", detail: "Relationship reset is the single highest-leverage move before the Fortinet renewal slips.", confidence: 88 },
            { title: "Deploy Anil Kapadia (Fortinet alliance)", detail: "Enforce partner-of-record to blunt Fortinet's direct pricing.", confidence: 84 },
          ],
        },
        { kind: "sources", items: ["ICICI Customer 360", "LIN churn model", "Deal IQ — FortiGate Refresh (Score 61)"] },
      ],
    },
  },
  {
    match: ["renewal", "due", "month", "this month"],
    summary: "There are ₹7.7 Cr of renewals landing this quarter. One — ICICI's Fortinet estate — is high-risk and needs intervention now.",
    answer: {
      blocks: [
        { kind: "text", body: "**6 renewals · ₹7.7 Cr** are in the next two quarters. One is flagged high-risk. Sorted by urgency:" },
        {
          kind: "renewals",
          rows: [
            { customer: "ICICI Bank", product: "Fortinet FortiGate Estate", value: "₹3.8 Cr", when: "41 days", risk: "High" },
            { customer: "Adani Group", product: "Fortinet OT Security", value: "₹2.2 Cr", when: "Feb 2027", risk: "Medium" },
            { customer: "HDFC Bank", product: "Palo Alto NGFW + Panorama", value: "₹2.1 Cr", when: "74 days", risk: "Low" },
            { customer: "Axis Bank", product: "Palo Alto NGFW", value: "₹1.8 Cr", when: "102 days", risk: "Low" },
            { customer: "HDFC Bank", product: "Cisco ISE", value: "₹94 L", when: "Nov 2026", risk: "Medium" },
          ],
        },
        {
          kind: "recommendations",
          items: [
            { title: "Prioritize the ICICI Fortinet renewal", detail: "High risk, 41 days out, champion gone. Needs CISO re-engagement + alliance support immediately.", confidence: 90 },
            { title: "Enable auto-renew on HDFC & Axis Palo Alto", detail: "Low risk, stable — protect with auto-renew and a light-touch QBR.", confidence: 82 },
          ],
        },
        { kind: "sources", items: ["Renewal pipeline", "LIN risk scoring"] },
      ],
    },
  },
  {
    match: ["avoid", "walk away", "which deals", "bad deal"],
    summary: "Two deals in your pipeline are destroying margin and strategic focus. LIN recommends walking away or repositioning.",
    answer: {
      blocks: [
        { kind: "text", body: "LIN scored every open opportunity. **2 deals** are flagged to avoid — low margin, weak fit, or unwinnable economics:" },
        {
          kind: "deals",
          intent: "avoid",
          rows: [
            { name: "Legacy DC Hardware Refresh", customer: "Tata Steel", score: 36, rec: "Walk Away", reason: "8% margin · high delivery cost · 3 vendors at floor pricing · no security attach" },
            { name: "OT/ICS Security Program", customer: "Adani Group", score: 48, rec: "Proceed with Caution", reason: "Budget deferred · prior delivery overran · entrenched Honeywell incumbent" },
          ],
        },
        {
          kind: "recommendations",
          items: [
            { title: "Decline Tata Steel hardware refresh", detail: "Race-to-the-bottom economics. Reposition only as a managed-security wrap, otherwise pass.", confidence: 88 },
            { title: "Gate Adani OT on the Mundra pilot", detail: "Don't invest pre-sales until the pilot delivers a measurable win.", confidence: 74 },
          ],
        },
        { kind: "sources", items: ["Deal IQ scoring engine", "Margin benchmarks", "Delivery cost model"] },
      ],
    },
  },
  {
    match: ["churn", "likely to churn", "at risk", "leaving"],
    summary: "Two accounts show elevated churn signals. ICICI is the most urgent — acting this week can save ₹3.8 Cr.",
    answer: {
      blocks: [
        { kind: "text", body: "LIN's churn model flags **2 accounts** with elevated risk. Drivers and recommended saves below:" },
        {
          kind: "churn",
          rows: [
            { customer: "ICICI Bank", logo: "IC", score: 58, drivers: ["Engagement −38% QoQ", "Champion departed", "Fortinet direct pressure", "Budget signals"], action: "CISO re-engagement + alliance escalation this week" },
            { customer: "Adani Group", logo: "AD", score: 54, drivers: ["OT budget deferred", "Prior delivery overran", "Incumbent Honeywell"], action: "Win the Mundra pilot to rebuild delivery trust" },
          ],
        },
        {
          kind: "recommendations",
          items: [
            { title: "Save ICICI — act within 7 days", detail: "₹3.8 Cr renewal at stake. The IndusInd save used the same playbook — bring Karan Mehta in.", confidence: 87 },
          ],
        },
        { kind: "sources", items: ["LIN churn model", "Engagement telemetry", "Renewal pipeline"] },
      ],
    },
  },
  {
    match: ["cross-sell", "cross sell", "crosssell", "upsell", "expand"],
    summary: "LIN found ₹3.6 Cr of high-confidence cross-sell, all grounded in patterns from peer Lauren accounts.",
    answer: {
      blocks: [
        { kind: "text", body: "Based on adoption patterns across your BFSI accounts, LIN surfaced **3 cross-sell plays worth ₹3.6 Cr** with strong precedent:" },
        {
          kind: "crossSell",
          rows: [
            { customer: "Axis Bank", product: "CrowdStrike Identity Protection", rationale: "Has Falcon EDR, no identity layer. 78% attach rate across 3 peer banks.", value: "₹1.2 Cr", confidence: 86 },
            { customer: "HDFC Bank", product: "Cortex XSOAR (SOC automation)", rationale: "Mature SOC + Palo Alto estate. Natural automation upsell.", value: "₹1.4 Cr", confidence: 81 },
            { customer: "SBI", product: "Prisma Cloud (CNAPP)", rationale: "Cloud migration underway; mirrors Reliance's CNAPP motion.", value: "₹1.0 Cr", confidence: 73 },
          ],
        },
        {
          kind: "caseStudies",
          rows: [
            { title: "Kotak EDR→Identity expansion", oem: "CrowdStrike", outcome: "Identity attach within 90 days of EDR go-live" },
          ],
        },
        { kind: "sources", items: ["Adoption pattern model", "Peer account benchmarks", "Customer 360"] },
      ],
    },
  },
  {
    match: ["competitor", "competition", "winning", "bfsi", "losing"],
    summary: "In BFSI, Cisco and Fortinet-direct are your sharpest threats — both winning on bundle pricing and going direct. Here's where they win and how to counter.",
    answer: {
      blocks: [
        { kind: "text", body: "Across **28 contested BFSI deals** this year, two competitors account for most losses. Threat breakdown:" },
        {
          kind: "competitors",
          rows: [
            { name: "Cisco", winRate: 42, note: "Wins on SASE bundle pricing & entrenched network estate", threat: "High" },
            { name: "Fortinet (Direct)", winRate: 38, note: "Going direct on renewals with floor hardware pricing", threat: "High" },
            { name: "Zscaler", winRate: 35, note: "Cloud-native SSE pull from cloud buyers", threat: "Moderate" },
            { name: "TCS", winRate: 31, note: "Leverages IT outsourcing & boardroom access", threat: "Moderate" },
          ],
        },
        {
          kind: "recommendations",
          items: [
            { title: "Counter Cisco with best-of-breed proof", detail: "Lead with CrowdStrike + Palo Alto MTTR wins at HDFC & Axis. Engage the security buyer, not the network team.", confidence: 85 },
            { title: "Defend renewals with services-wrap", detail: "Neutralize Fortinet-direct pricing by shifting from box price to lifecycle TCO + managed ops.", confidence: 82 },
          ],
        },
        { kind: "sources", items: ["Competition Hub", "Win/Loss analysis (Q2 '26)", "Pricing intelligence"] },
      ],
    },
  },
];

const FALLBACK: CannedResponse = {
  blocks: [
    {
      kind: "text",
      body:
        "I've synthesized what Lauren knows across **6 strategic accounts, 142 meetings, and 38 active opportunities**. Here's a snapshot of what needs your attention — ask me anything about a customer, deal, renewal, or competitor.",
    },
    {
      kind: "stats",
      items: [
        { label: "Pipeline at risk", value: "₹3.8 Cr", tone: "rose" },
        { label: "Deals to fight", value: "₹22.6 Cr", tone: "emerald" },
        { label: "Cross-sell found", value: "₹3.6 Cr", tone: "lin" },
        { label: "Renewals (90d)", value: "₹7.7 Cr", tone: "amber" },
      ],
    },
    {
      kind: "recommendations",
      items: [
        { title: "Save ICICI before the Fortinet renewal slips", detail: "Highest-leverage action this week — CISO re-engagement + alliance escalation.", confidence: 87 },
        { title: "Fight the HDFC branch expansion", detail: "Score 92. OEM-funded, high margin, low risk. Maximize investment.", confidence: 94 },
      ],
    },
    { kind: "sources", items: ["LIN — Lauren Intelligence Network", "Customer 360", "Deal IQ", "Competition Hub"] },
  ],
};

// Contextual next steps, parallel to KEYED order. These turn a one-shot answer
// into a workflow: draft the email, open the record, chase the next signal.
const FOLLOWUPS: FollowUp[][] = [
  [
    { label: "Draft the follow-up email to Rajesh", ask: "Draft a follow-up email to Rajesh Iyer after the HDFC QBR" },
    { label: "Open HDFC Customer 360", href: "/customers/hdfc" },
    { label: "Show the Cisco battlecard", ask: "What competitors are winning in BFSI?" },
  ],
  [
    { label: "Open ICICI Customer 360", href: "/customers/icici" },
    { label: "Draft a re-engagement note to the CISO", ask: "Draft a re-engagement note to Prakash Menon at ICICI" },
    { label: "Show customers likely to churn", ask: "Show customers likely to churn" },
  ],
  [
    { label: "Which deals should we avoid?", ask: "Which deals should we avoid?" },
    { label: "Open Deal IQ", href: "/deals" },
    { label: "Show customers likely to churn", ask: "Show customers likely to churn" },
  ],
  [
    { label: "Open Deal IQ", href: "/deals" },
    { label: "Recommend cross-sell opportunities", ask: "Recommend cross-sell opportunities" },
  ],
  [
    { label: "Open ICICI Customer 360", href: "/customers/icici" },
    { label: "Summarize our relationship with ICICI", ask: "Summarize our relationship with ICICI" },
    { label: "Recommend cross-sell opportunities", ask: "Recommend cross-sell opportunities" },
  ],
  [
    { label: "Open Deal IQ", href: "/deals" },
    { label: "Prepare me for tomorrow's HDFC meeting", ask: "Prepare me for tomorrow's HDFC meeting" },
  ],
  [
    { label: "Open Competition Hub", href: "/competition" },
    { label: "Which deals should we avoid?", ask: "Which deals should we avoid?" },
    { label: "Prepare me for tomorrow's HDFC meeting", ask: "Prepare me for tomorrow's HDFC meeting" },
  ],
];

const FALLBACK_FOLLOWUPS: FollowUp[] = [
  { label: "Prepare me for tomorrow's HDFC meeting", ask: "Prepare me for tomorrow's HDFC meeting" },
  { label: "Show customers likely to churn", ask: "Show customers likely to churn" },
  { label: "Recommend cross-sell opportunities", ask: "Recommend cross-sell opportunities" },
];

export function answerFor(query: string): {
  summary: string;
  response: CannedResponse;
  followUps: FollowUp[];
} {
  const q = query.toLowerCase();
  let bestIndex = -1;
  let bestScore = 0;
  KEYED.forEach((k, i) => {
    const score = k.match.reduce((s, m) => (q.includes(m) ? s + 1 : s), 0);
    if (score > bestScore) {
      bestScore = score;
      bestIndex = i;
    }
  });
  if (bestIndex >= 0 && bestScore > 0) {
    const best = KEYED[bestIndex];
    return { summary: best.summary, response: best.answer, followUps: FOLLOWUPS[bestIndex] ?? FALLBACK_FOLLOWUPS };
  }
  return {
    summary:
      "Here's a synthesis from across Lauren's collective knowledge — surfaced from every meeting, deal, and signal in the network.",
    response: FALLBACK,
    followUps: FALLBACK_FOLLOWUPS,
  };
}

export type { LucideIcon };
