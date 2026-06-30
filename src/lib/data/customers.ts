export type HealthBand = "thriving" | "healthy" | "watch" | "at-risk";

export interface DecisionMaker {
  name: string;
  role: string;
  influence: "Champion" | "Economic Buyer" | "Technical Buyer" | "Detractor" | "Influencer";
  sentiment: "positive" | "neutral" | "negative";
  lastTouch: string;
}

export interface TimelineEvent {
  date: string;
  title: string;
  detail: string;
  type: "meeting" | "deal" | "renewal" | "support" | "alert" | "milestone";
  owner: string;
}

export interface CaseStudy {
  title: string;
  vertical: string;
  oem: string;
  outcome: string;
}

export interface Customer {
  id: string;
  name: string;
  legal: string;
  logo: string; // monogram
  vertical: string;
  tier: "Strategic" | "Enterprise" | "Growth";
  accountOwner: string;
  region: string;
  since: string;
  health: HealthBand;
  healthScore: number;
  lifetimeValue: number;
  openPipeline: number;
  arr: number;
  nps: number;
  summary: string;
  signals: { label: string; tone: "emerald" | "amber" | "rose" | "lin" }[];
  trend: number[];
  decisionMakers: DecisionMaker[];
  timeline: TimelineEvent[];
  renewals: {
    product: string;
    oem: string;
    value: number;
    date: string;
    risk: "Low" | "Medium" | "High";
    auto: boolean;
  }[];
  competitors: { name: string; status: "Incumbent" | "Challenger" | "Displaced"; threat: number }[];
  proposals: { title: string; value: number; stage: string; date: string }[];
  caseStudies: CaseStudy[];
  pocs: { title: string; oem: string; status: "Live" | "Won" | "Scheduled"; owner: string }[];
  actionItems: { task: string; owner: string; due: string; priority: "High" | "Medium" | "Low" }[];
  experts: { name: string; role: string; expertise: string }[];
  products: string[];
}

export const customers: Customer[] = [
  {
    id: "hdfc",
    name: "HDFC Bank",
    legal: "HDFC Bank Limited",
    logo: "HD",
    vertical: "BFSI · Private Bank",
    tier: "Strategic",
    accountOwner: "Mehek Thareja",
    region: "Mumbai · West",
    since: "2016",
    health: "healthy",
    healthScore: 82,
    lifetimeValue: 412000000,
    openPipeline: 86000000,
    arr: 94000000,
    nps: 64,
    summary:
      "HDFC Bank is Lauren's largest BFSI relationship, anchored on a multi-year Palo Alto + CrowdStrike security modernization. The CISO office is actively expanding Zero Trust to retail branches. Renewal momentum is strong, but Cisco is lobbying the network team on SASE. A ₹8.6 Cr branch-security expansion is the next strategic play, with OEM co-funding already verbally committed.",
    signals: [
      { label: "Zero Trust expansion live", tone: "emerald" },
      { label: "Cisco lobbying network team", tone: "amber" },
      { label: "OEM co-funding committed", tone: "lin" },
    ],
    trend: [62, 64, 61, 68, 72, 70, 76, 79, 82],
    decisionMakers: [
      { name: "Rajesh Iyer", role: "Chief Information Security Officer", influence: "Champion", sentiment: "positive", lastTouch: "3 days ago" },
      { name: "Anita Desai", role: "EVP, Technology", influence: "Economic Buyer", sentiment: "positive", lastTouch: "2 weeks ago" },
      { name: "Vikram Nair", role: "Head of Network Engineering", influence: "Detractor", sentiment: "negative", lastTouch: "5 days ago" },
      { name: "Sneha Kulkarni", role: "Lead Security Architect", influence: "Technical Buyer", sentiment: "positive", lastTouch: "Yesterday" },
    ],
    timeline: [
      { date: "Jun 28", title: "QBR with CISO office", detail: "Reviewed Zero Trust rollout — 740 of 1,100 branches live. Agreed to accelerate phase 3.", type: "meeting", owner: "Mehek Thareja" },
      { date: "Jun 21", title: "Branch Security Expansion proposal sent", detail: "₹8.6 Cr scope across 360 branches with Palo Alto co-funding.", type: "deal", owner: "Mehek Thareja" },
      { date: "Jun 14", title: "Cisco SASE counter-pitch detected", detail: "Network team evaluating Cisco Umbrella as alternative. Flagged by LIN.", type: "alert", owner: "LIN" },
      { date: "Jun 02", title: "CrowdStrike Falcon renewal closed", detail: "₹6.2 Cr · 3-year · 18% uplift. Auto-renew enabled.", type: "renewal", owner: "Karan Mehta" },
      { date: "May 19", title: "Architecture workshop", detail: "Joint session with Palo Alto SE on micro-segmentation for core banking.", type: "milestone", owner: "Sneha Kulkarni" },
    ],
    renewals: [
      { product: "Palo Alto NGFW + Panorama", oem: "Palo Alto", value: 21000000, date: "Sep 2026", risk: "Low", auto: true },
      { product: "CrowdStrike Falcon Complete", oem: "CrowdStrike", value: 62000000, date: "Renewed", risk: "Low", auto: true },
      { product: "Cisco ISE", oem: "Cisco", value: 9400000, date: "Nov 2026", risk: "Medium", auto: false },
    ],
    competitors: [
      { name: "Cisco", status: "Challenger", threat: 68 },
      { name: "Fortinet", status: "Displaced", threat: 22 },
      { name: "Zscaler", status: "Challenger", threat: 41 },
    ],
    proposals: [
      { title: "Branch Security Expansion — Phase 3", value: 86000000, stage: "Negotiation", date: "Jun 21" },
      { title: "SOC-as-a-Service uplift", value: 24000000, stage: "Qualified", date: "May 30" },
    ],
    caseStudies: [
      { title: "Axis Bank Zero Trust at scale", vertical: "BFSI", oem: "Palo Alto", outcome: "1,400 branches secured in 9 months, 40% fewer incidents" },
      { title: "Kotak SOC consolidation", vertical: "BFSI", oem: "CrowdStrike", outcome: "MTTR cut from 4h to 22min" },
    ],
    pocs: [
      { title: "Prisma SASE for retail branches", oem: "Palo Alto", status: "Live", owner: "Sneha Kulkarni" },
      { title: "Falcon Identity Threat Protection", oem: "CrowdStrike", status: "Won", owner: "Karan Mehta" },
    ],
    actionItems: [
      { task: "Send revised branch expansion BOM with OEM funding letter", owner: "Mehek Thareja", due: "Jul 03", priority: "High" },
      { task: "Counter Cisco SASE narrative — prep battlecard for Vikram", owner: "Karan Mehta", due: "Jul 05", priority: "High" },
      { task: "Schedule Panorama renewal kickoff", owner: "Mehek Thareja", due: "Jul 10", priority: "Medium" },
    ],
    experts: [
      { name: "Karan Mehta", role: "Principal Security Architect", expertise: "Palo Alto Zero Trust, BFSI" },
      { name: "Divya Raman", role: "OEM Alliance Lead — CrowdStrike", expertise: "Co-funding & deal registration" },
    ],
    products: ["Palo Alto NGFW", "CrowdStrike Falcon", "Cisco ISE", "Prisma SASE"],
  },
  {
    id: "icici",
    name: "ICICI Bank",
    legal: "ICICI Bank Limited",
    logo: "IC",
    vertical: "BFSI · Private Bank",
    tier: "Strategic",
    accountOwner: "Mehek Thareja",
    region: "Mumbai · West",
    since: "2018",
    health: "watch",
    healthScore: 58,
    lifetimeValue: 286000000,
    openPipeline: 52000000,
    arr: 61000000,
    nps: 41,
    summary:
      "ICICI is a high-value but cooling relationship. The Fortinet firewall estate is up for renewal and Fortinet's direct team is pricing aggressively to defend. Our champion moved to a new role in March, leaving the economic buyer relationship thin. LIN flags elevated churn risk on the network security line, offset by a strong, growing CrowdStrike footprint. Re-engagement at the CISO level is the priority.",
    signals: [
      { label: "Champion changed role", tone: "rose" },
      { label: "Fortinet defending aggressively", tone: "amber" },
      { label: "CrowdStrike footprint growing", tone: "emerald" },
    ],
    trend: [74, 71, 69, 66, 64, 60, 59, 57, 58],
    decisionMakers: [
      { name: "Prakash Menon", role: "Head of Information Security", influence: "Economic Buyer", sentiment: "neutral", lastTouch: "3 weeks ago" },
      { name: "Ritu Agarwal", role: "Deputy CISO", influence: "Influencer", sentiment: "neutral", lastTouch: "1 month ago" },
      { name: "Sameer Joshi", role: "Network Security Lead", influence: "Technical Buyer", sentiment: "negative", lastTouch: "2 weeks ago" },
    ],
    timeline: [
      { date: "Jun 24", title: "LIN churn signal raised", detail: "Engagement down 38% QoQ. Fortinet renewal at risk.", type: "alert", owner: "LIN" },
      { date: "Jun 12", title: "Renewal scoping call", detail: "Sameer indicated budget pressure; exploring Fortinet direct.", type: "meeting", owner: "Mehek Thareja" },
      { date: "May 28", title: "CrowdStrike expansion landed", detail: "Added 4,000 endpoints across treasury & markets.", type: "deal", owner: "Karan Mehta" },
      { date: "Apr 02", title: "Champion transition", detail: "Former CISO sponsor moved to Group Risk. Relationship reset needed.", type: "milestone", owner: "Mehek Thareja" },
    ],
    renewals: [
      { product: "Fortinet FortiGate Estate", oem: "Fortinet", value: 38000000, date: "Aug 2026", risk: "High", auto: false },
      { product: "CrowdStrike Falcon", oem: "CrowdStrike", value: 19000000, date: "Jan 2027", risk: "Low", auto: true },
    ],
    competitors: [
      { name: "Fortinet (direct)", status: "Incumbent", threat: 74 },
      { name: "Palo Alto", status: "Challenger", threat: 36 },
    ],
    proposals: [
      { title: "FortiGate refresh + managed services", value: 52000000, stage: "At Risk", date: "Jun 12" },
    ],
    caseStudies: [
      { title: "SBI managed firewall transformation", vertical: "BFSI", oem: "Palo Alto", outcome: "Replaced legacy estate, 30% TCO reduction" },
    ],
    pocs: [{ title: "Falcon Next-Gen SIEM", oem: "CrowdStrike", status: "Scheduled", owner: "Karan Mehta" }],
    actionItems: [
      { task: "Secure CISO-level re-engagement meeting", owner: "Mehek Thareja", due: "Jul 04", priority: "High" },
      { task: "Build Fortinet retention battlecard with OEM support", owner: "Divya Raman", due: "Jul 08", priority: "High" },
    ],
    experts: [
      { name: "Anil Kapadia", role: "Fortinet Alliance Manager", expertise: "Renewal defense, BFSI pricing" },
      { name: "Karan Mehta", role: "Principal Security Architect", expertise: "EDR/XDR migration" },
    ],
    products: ["Fortinet FortiGate", "CrowdStrike Falcon"],
  },
  {
    id: "reliance",
    name: "Reliance Industries",
    legal: "Reliance Industries Limited",
    logo: "RI",
    vertical: "Conglomerate · Energy & Telecom",
    tier: "Strategic",
    accountOwner: "Arjun Reddy",
    region: "Mumbai · West",
    since: "2019",
    health: "thriving",
    healthScore: 91,
    lifetimeValue: 528000000,
    openPipeline: 140000000,
    arr: 122000000,
    nps: 71,
    summary:
      "Reliance is Lauren's fastest-growing strategic account, spanning Jio, Retail, and the O2C business. A platform-level AWS + Microsoft cloud security mandate is driving multi-OEM expansion. Executive sponsorship is exceptionally strong. The next frontier is a group-wide CNAPP standardization worth ₹14 Cr, where Lauren is the clear front-runner with sole-source positioning.",
    signals: [
      { label: "Group-wide CNAPP mandate", tone: "lin" },
      { label: "Sole-source positioning", tone: "emerald" },
      { label: "Exec sponsorship strong", tone: "emerald" },
    ],
    trend: [78, 80, 82, 85, 86, 88, 89, 90, 91],
    decisionMakers: [
      { name: "Mukesh Verma", role: "Group Chief Digital Officer", influence: "Economic Buyer", sentiment: "positive", lastTouch: "4 days ago" },
      { name: "Pooja Shah", role: "Head of Cloud Security, Jio", influence: "Champion", sentiment: "positive", lastTouch: "Yesterday" },
      { name: "Imran Sheikh", role: "Cloud Platform Architect", influence: "Technical Buyer", sentiment: "positive", lastTouch: "2 days ago" },
    ],
    timeline: [
      { date: "Jun 27", title: "CNAPP standardization workshop", detail: "Aligned on Wiz + Microsoft Defender for Cloud reference architecture.", type: "meeting", owner: "Arjun Reddy" },
      { date: "Jun 18", title: "AWS security expansion closed", detail: "₹11 Cr · GuardDuty + Security Hub across 9 accounts.", type: "deal", owner: "Arjun Reddy" },
      { date: "Jun 05", title: "Jio retail rollout milestone", detail: "Defender for Cloud live across 1,200 retail workloads.", type: "milestone", owner: "Pooja Shah" },
    ],
    renewals: [
      { product: "AWS Security Suite", oem: "AWS", value: 44000000, date: "Mar 2027", risk: "Low", auto: true },
      { product: "Microsoft Defender for Cloud", oem: "Microsoft", value: 31000000, date: "Dec 2026", risk: "Low", auto: true },
    ],
    competitors: [
      { name: "TCS (SI)", status: "Challenger", threat: 44 },
      { name: "Wipro (SI)", status: "Displaced", threat: 18 },
    ],
    proposals: [
      { title: "Group CNAPP Standardization", value: 140000000, stage: "Proposal", date: "Jun 27" },
    ],
    caseStudies: [
      { title: "Adani multi-cloud CNAPP", vertical: "Conglomerate", oem: "Microsoft", outcome: "Unified posture across 3 clouds, 60% alert reduction" },
    ],
    pocs: [
      { title: "Wiz CNAPP group pilot", oem: "Microsoft", status: "Live", owner: "Imran Sheikh" },
      { title: "AWS Security Lake", oem: "AWS", status: "Won", owner: "Arjun Reddy" },
    ],
    actionItems: [
      { task: "Finalize CNAPP commercial construct with group procurement", owner: "Arjun Reddy", due: "Jul 02", priority: "High" },
      { task: "Lock AWS + Microsoft joint funding for pilot", owner: "Divya Raman", due: "Jul 06", priority: "Medium" },
    ],
    experts: [
      { name: "Neha Singhania", role: "Cloud Security Practice Lead", expertise: "CNAPP, multi-cloud, AWS + Azure" },
      { name: "Arjun Reddy", role: "Strategic Account Director", expertise: "Conglomerate selling motion" },
    ],
    products: ["AWS Security Suite", "Microsoft Defender for Cloud", "Wiz CNAPP"],
  },
  {
    id: "axis",
    name: "Axis Bank",
    legal: "Axis Bank Limited",
    logo: "AX",
    vertical: "BFSI · Private Bank",
    tier: "Enterprise",
    accountOwner: "Mehek Thareja",
    region: "Mumbai · West",
    since: "2020",
    health: "healthy",
    healthScore: 76,
    lifetimeValue: 168000000,
    openPipeline: 34000000,
    arr: 47000000,
    nps: 58,
    summary:
      "Axis Bank is a reference-grade Palo Alto Zero Trust deployment that Lauren uses across BFSI pitches. The relationship is stable and expanding into SOC modernization. A managed detection & response upsell is in flight, with the security operations team strongly supportive.",
    signals: [
      { label: "Reference account", tone: "emerald" },
      { label: "MDR upsell in flight", tone: "lin" },
    ],
    trend: [68, 70, 71, 73, 72, 74, 75, 76, 76],
    decisionMakers: [
      { name: "Deepak Rao", role: "CISO", influence: "Champion", sentiment: "positive", lastTouch: "1 week ago" },
      { name: "Maya Pillai", role: "Head of SecOps", influence: "Technical Buyer", sentiment: "positive", lastTouch: "4 days ago" },
    ],
    timeline: [
      { date: "Jun 25", title: "MDR proposal review", detail: "SecOps endorsed CrowdStrike Falcon Complete managed tier.", type: "meeting", owner: "Mehek Thareja" },
      { date: "Jun 10", title: "Reference call hosted for SBI", detail: "Deepak shared Zero Trust journey — strong endorsement.", type: "milestone", owner: "Mehek Thareja" },
    ],
    renewals: [
      { product: "Palo Alto NGFW", oem: "Palo Alto", value: 18000000, date: "Oct 2026", risk: "Low", auto: true },
    ],
    competitors: [{ name: "Fortinet", status: "Displaced", threat: 20 }],
    proposals: [{ title: "Managed Detection & Response", value: 34000000, stage: "Qualified", date: "Jun 25" }],
    caseStudies: [{ title: "HDFC branch security", vertical: "BFSI", oem: "Palo Alto", outcome: "740 branches in 6 months" }],
    pocs: [{ title: "Falcon Complete MDR", oem: "CrowdStrike", status: "Scheduled", owner: "Maya Pillai" }],
    actionItems: [
      { task: "Send MDR commercials with 3-year ramp", owner: "Mehek Thareja", due: "Jul 07", priority: "Medium" },
    ],
    experts: [{ name: "Karan Mehta", role: "Principal Security Architect", expertise: "MDR, SOC modernization" }],
    products: ["Palo Alto NGFW", "CrowdStrike Falcon"],
  },
  {
    id: "adani",
    name: "Adani Group",
    legal: "Adani Enterprises Limited",
    logo: "AD",
    vertical: "Conglomerate · Infrastructure",
    tier: "Enterprise",
    accountOwner: "Arjun Reddy",
    region: "Ahmedabad · West",
    since: "2021",
    health: "watch",
    healthScore: 54,
    lifetimeValue: 142000000,
    openPipeline: 61000000,
    arr: 38000000,
    nps: 39,
    summary:
      "Adani spans ports, energy, and airports with a fragmented security posture. A large OT/ICS security opportunity is open but stalled on internal budget reprioritization. Delivery on the last project ran over, denting confidence. Recovery hinges on a successful Fortinet OT pilot at Mundra Port.",
    signals: [
      { label: "OT/ICS opportunity stalled", tone: "amber" },
      { label: "Prior delivery overran", tone: "rose" },
      { label: "Mundra pilot decisive", tone: "lin" },
    ],
    trend: [66, 63, 60, 58, 55, 53, 52, 54, 54],
    decisionMakers: [
      { name: "Harish Bhatt", role: "Group CISO", influence: "Economic Buyer", sentiment: "neutral", lastTouch: "2 weeks ago" },
      { name: "Ravi Shankar", role: "OT Security Lead", influence: "Influencer", sentiment: "neutral", lastTouch: "1 week ago" },
    ],
    timeline: [
      { date: "Jun 20", title: "OT pilot scoping at Mundra", detail: "Fortinet OT Security pilot agreed for 60 days.", type: "milestone", owner: "Arjun Reddy" },
      { date: "May 15", title: "Budget reprioritization flagged", detail: "Capex shifted to renewables; security deferred to H2.", type: "alert", owner: "LIN" },
    ],
    renewals: [{ product: "Fortinet OT Security", oem: "Fortinet", value: 22000000, date: "Feb 2027", risk: "Medium", auto: false }],
    competitors: [{ name: "Honeywell", status: "Incumbent", threat: 58 }, { name: "Cisco", status: "Challenger", threat: 40 }],
    proposals: [{ title: "OT/ICS Security Program", value: 61000000, stage: "On Hold", date: "Jun 20" }],
    caseStudies: [{ title: "L&T plant OT segmentation", vertical: "Infrastructure", oem: "Fortinet", outcome: "Zero unplanned OT downtime in 12 months" }],
    pocs: [{ title: "Fortinet OT at Mundra Port", oem: "Fortinet", status: "Live", owner: "Ravi Shankar" }],
    actionItems: [
      { task: "Drive Mundra pilot to measurable win by Jul 31", owner: "Arjun Reddy", due: "Jul 15", priority: "High" },
    ],
    experts: [{ name: "Sunil Gowda", role: "OT/ICS Practice Lead", expertise: "Fortinet OT, critical infrastructure" }],
    products: ["Fortinet OT Security"],
  },
  {
    id: "sbi",
    name: "State Bank of India",
    legal: "State Bank of India",
    logo: "SB",
    vertical: "BFSI · Public Sector Bank",
    tier: "Enterprise",
    accountOwner: "Mehek Thareja",
    region: "Mumbai · West",
    since: "2017",
    health: "healthy",
    healthScore: 73,
    lifetimeValue: 224000000,
    openPipeline: 78000000,
    arr: 66000000,
    nps: 52,
    summary:
      "SBI is a large public-sector relationship governed by GeM and tender cycles. A nationwide managed firewall transformation is mid-flight. Procurement is complex but Lauren's L1 positioning and Palo Alto co-funding keep margins viable. Compliance with RBI guidelines is the dominant buying driver.",
    signals: [
      { label: "Tender-driven, L1 positioned", tone: "amber" },
      { label: "RBI compliance is key driver", tone: "lin" },
      { label: "Palo Alto co-funding secured", tone: "emerald" },
    ],
    trend: [70, 69, 71, 72, 71, 73, 72, 73, 73],
    decisionMakers: [
      { name: "G. Subramanian", role: "DGM, IT Security", influence: "Economic Buyer", sentiment: "neutral", lastTouch: "1 week ago" },
      { name: "Lata Menon", role: "AGM, Network", influence: "Technical Buyer", sentiment: "positive", lastTouch: "5 days ago" },
    ],
    timeline: [
      { date: "Jun 22", title: "Managed firewall milestone", detail: "Phase 2 covering 6,000 branches signed off.", type: "milestone", owner: "Mehek Thareja" },
      { date: "Jun 08", title: "Tender clarification submitted", detail: "Responded to GeM technical queries for SOC RFP.", type: "deal", owner: "Mehek Thareja" },
    ],
    renewals: [{ product: "Palo Alto Managed Firewall", oem: "Palo Alto", value: 48000000, date: "Apr 2027", risk: "Low", auto: false }],
    competitors: [{ name: "Cisco", status: "Challenger", threat: 50 }, { name: "Fortinet", status: "Challenger", threat: 38 }],
    proposals: [{ title: "Nationwide SOC RFP", value: 78000000, stage: "Tender", date: "Jun 08" }],
    caseStudies: [{ title: "ICICI firewall managed services", vertical: "BFSI", oem: "Palo Alto", outcome: "99.99% uptime, RBI audit clean" }],
    pocs: [{ title: "Cortex XSOAR for SOC", oem: "Palo Alto", status: "Scheduled", owner: "Lata Menon" }],
    actionItems: [
      { task: "Submit SOC RFP technical + commercial bid", owner: "Mehek Thareja", due: "Jul 09", priority: "High" },
    ],
    experts: [{ name: "Karan Mehta", role: "Principal Security Architect", expertise: "PSU tenders, managed SOC" }],
    products: ["Palo Alto Managed Firewall", "Cortex XSOAR"],
  },
];

export const customerById = (id: string) => customers.find((c) => c.id === id);

export const healthMeta: Record<HealthBand, { label: string; tone: "emerald" | "amber" | "rose" | "lin"; color: string }> = {
  thriving: { label: "Thriving", tone: "emerald", color: "#34d399" },
  healthy: { label: "Healthy", tone: "lin", color: "#7c6cff" },
  watch: { label: "Needs Attention", tone: "amber", color: "#fbbf24" },
  "at-risk": { label: "At Risk", tone: "rose", color: "#fb7185" },
};
