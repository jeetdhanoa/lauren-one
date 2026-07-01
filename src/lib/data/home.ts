export const user = {
  name: "Mehek",
  fullName: "Mehek Thareja",
  role: "Cybersecurity Presales — BFSI",
  region: "Mumbai · West",
};

export const priorities: {
  id: string;
  title: string;
  context: string;
  impact: string;
  due: string;
  tone: "lin" | "rose" | "emerald" | "amber";
  icon: string;
  ask?: string;
  href?: string;
}[] = [
  {
    id: "p1",
    title: "Send HDFC branch expansion BOM with OEM funding letter",
    context: "₹8.6 Cr deal in negotiation · Cisco lobbying detected",
    impact: "High",
    due: "Due today",
    tone: "lin",
    icon: "FileText",
    ask: "Prepare me for tomorrow's HDFC meeting",
  },
  {
    id: "p2",
    title: "Re-engage ICICI CISO before Fortinet renewal slips",
    context: "₹3.8 Cr renewal at risk · champion changed role",
    impact: "Critical",
    due: "Due today",
    tone: "rose",
    icon: "TriangleAlert",
    ask: "Summarize our relationship with ICICI",
  },
  {
    id: "p3",
    title: "Approve Reliance CNAPP commercial construct",
    context: "₹14 Cr sole-source · group procurement waiting",
    impact: "High",
    due: "By 2:00 PM",
    tone: "emerald",
    icon: "CircleCheck",
    href: "/customers/reliance",
  },
];

export const meetings = [
  {
    id: "m1",
    time: "10:30",
    title: "HDFC Bank — QBR follow-up",
    attendees: ["Rajesh Iyer", "Sneha Kulkarni"],
    type: "Strategic",
    prepReady: true,
    ask: "Prepare me for tomorrow's HDFC meeting",
  },
  {
    id: "m2",
    time: "13:00",
    title: "Reliance — CNAPP commercials",
    attendees: ["Mukesh Verma", "Arjun Reddy"],
    type: "Deal",
    prepReady: true,
    ask: "Prepare me for the Reliance CNAPP commercials meeting",
  },
  {
    id: "m3",
    time: "16:30",
    title: "ICICI — CISO reconnect",
    attendees: ["Prakash Menon"],
    type: "Recovery",
    prepReady: false,
    ask: "Summarize our relationship with ICICI",
  },
];

export const renewals: {
  customer: string;
  product: string;
  value: number;
  days: number;
  risk: "Low" | "Medium" | "High";
}[] = [
  { customer: "HDFC Bank", product: "Palo Alto NGFW", value: 21000000, days: 74, risk: "Low" },
  { customer: "ICICI Bank", product: "Fortinet Estate", value: 38000000, days: 41, risk: "High" },
  { customer: "Axis Bank", product: "Palo Alto NGFW", value: 18000000, days: 102, risk: "Low" },
];

export const attention = [
  { customer: "ICICI Bank", logo: "IC", reason: "Engagement down 38% QoQ · renewal at risk", health: 58, tone: "rose" as const },
  { customer: "Adani Group", logo: "AD", reason: "OT budget deferred · pilot decisive", health: 54, tone: "amber" as const },
];

export const competitorAlerts = [
  {
    id: "a1",
    competitor: "Cisco",
    headline: "Cisco SASE counter-pitch at HDFC network team",
    detail: "LIN detected Umbrella evaluation. Battlecard ready.",
    severity: "High" as const,
    when: "2h ago",
  },
  {
    id: "a2",
    competitor: "Fortinet",
    headline: "Fortinet going direct on ICICI renewal",
    detail: "Aggressive hardware pricing detected. Partner-of-record escalation advised.",
    severity: "High" as const,
    when: "Yesterday",
  },
];

export const opportunities = [
  { name: "Branch Security Expansion", customer: "HDFC Bank", value: 86000000, score: 92, stage: "Negotiation" },
  { name: "Group CNAPP Standardization", customer: "Reliance", value: 140000000, score: 89, stage: "Proposal" },
  { name: "Nationwide SOC RFP", customer: "SBI", value: 78000000, score: 74, stage: "Tender" },
];

export const aiRecommendations = [
  {
    id: "r1",
    title: "Cross-sell CrowdStrike Identity to Axis",
    reason: "Axis has Falcon EDR but no identity protection. 3 peer banks adopted after EDR — 78% attach rate.",
    confidence: 86,
    value: 12000000,
  },
  {
    id: "r2",
    title: "Bring Karan Mehta into the ICICI recovery",
    reason: "Karan led the IndusInd save with the same Fortinet-direct dynamic. Internal expert match.",
    confidence: 91,
    value: 0,
  },
  {
    id: "r3",
    title: "Use HDFC Zero Trust as SBI reference",
    reason: "SBI SOC RFP scoring weights proven BFSI deployments. HDFC is your strongest proof point.",
    confidence: 83,
    value: 0,
  },
];

export const learning = {
  title: "Winning against OEM-direct motions",
  subtitle: "5-min playbook · drawn from 14 Lauren wins",
  detail:
    "How top performers convert renewals when the OEM goes direct — the services-wrap, partner-of-record escalation, and TCO reframe that saved ₹62 Cr last year.",
  progress: 0,
  contributedBy: "Karan Mehta",
};

export const pulse = {
  knowledgeContributions: 1284,
  contributorsToday: 47,
  questionsAnswered: 312,
  hoursReclaimed: 96,
};
