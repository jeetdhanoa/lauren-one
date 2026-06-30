export interface Competitor {
  id: string;
  name: string;
  type: "OEM Direct" | "Systems Integrator" | "Pure-play";
  logo: string;
  winRateVsUs: number; // their win rate against us, %
  trend: number[];
  dealsContested: number;
  avgDiscount: number; // % they discount
  threatLevel: "Critical" | "High" | "Moderate" | "Low";
  strengths: string[];
  weaknesses: string[];
  playbook: { title: string; moves: string[] };
  verticalStrength: Record<string, number>; // 0-100 by vertical
}

export const competitors: Competitor[] = [
  {
    id: "cisco",
    name: "Cisco",
    type: "OEM Direct",
    logo: "CS",
    winRateVsUs: 42,
    trend: [38, 40, 39, 44, 43, 45, 42, 41, 42],
    dealsContested: 28,
    avgDiscount: 34,
    threatLevel: "High",
    strengths: ["Entrenched network estate", "SASE bundle pricing", "CXO relationships in BFSI"],
    weaknesses: ["Slower security innovation", "Complex licensing", "Weaker EDR/XDR story"],
    playbook: {
      title: "Beating Cisco SASE",
      moves: [
        "Lead with best-of-breed Zero Trust vs. Cisco's bundle lock-in",
        "Quantify CrowdStrike + Palo Alto MTTR advantage with HDFC/Axis proof",
        "Use OEM co-funding to neutralize Cisco's discount leverage",
        "Engage security buyer directly, bypass network-team bias",
      ],
    },
    verticalStrength: { BFSI: 68, Conglomerate: 54, Manufacturing: 72, "Public Sector": 76 },
  },
  {
    id: "fortinet-direct",
    name: "Fortinet (Direct)",
    type: "OEM Direct",
    logo: "FT",
    winRateVsUs: 38,
    trend: [30, 32, 34, 36, 35, 38, 40, 39, 38],
    dealsContested: 19,
    avgDiscount: 41,
    threatLevel: "High",
    strengths: ["Aggressive hardware pricing", "Going direct on renewals", "Strong price-performance"],
    weaknesses: ["Limited managed services", "Thin local delivery", "Weak in cloud-native"],
    playbook: {
      title: "Defending vs. Fortinet Direct",
      moves: [
        "Wrap hardware in managed services to shift from price to value",
        "Escalate to Fortinet alliance team to enforce partner-of-record",
        "Anchor on lifecycle TCO, not upfront box price",
        "Lock multi-year renewal with co-termed services",
      ],
    },
    verticalStrength: { BFSI: 58, Conglomerate: 46, Manufacturing: 64, "Public Sector": 52 },
  },
  {
    id: "tcs",
    name: "TCS",
    type: "Systems Integrator",
    logo: "TC",
    winRateVsUs: 31,
    trend: [36, 34, 33, 32, 30, 31, 29, 30, 31],
    dealsContested: 22,
    avgDiscount: 26,
    threatLevel: "Moderate",
    strengths: ["Scale & delivery muscle", "Existing IT outsourcing", "Boardroom access"],
    weaknesses: ["Generalist, not security-led", "Slower, process-heavy", "Lower security depth"],
    playbook: {
      title: "Outflanking TCS",
      moves: [
        "Position specialist depth vs. generalist breadth",
        "Move fast — exploit their long procurement cycles",
        "Bring OEM principal engineers they can't match",
        "Win the technical evaluation decisively",
      ],
    },
    verticalStrength: { BFSI: 62, Conglomerate: 70, Manufacturing: 58, "Public Sector": 66 },
  },
  {
    id: "wipro",
    name: "Wipro",
    type: "Systems Integrator",
    logo: "WP",
    winRateVsUs: 24,
    trend: [30, 28, 27, 26, 25, 24, 23, 24, 24],
    dealsContested: 14,
    avgDiscount: 29,
    threatLevel: "Low",
    strengths: ["Managed services scale", "Cloud partnerships"],
    weaknesses: ["Inconsistent security practice", "Losing share to specialists"],
    playbook: {
      title: "Closing out Wipro",
      moves: [
        "Highlight specialist certifications & OEM tiers",
        "Show faster time-to-value with proof points",
        "Press on their recent BFSI losses",
      ],
    },
    verticalStrength: { BFSI: 48, Conglomerate: 56, Manufacturing: 50, "Public Sector": 54 },
  },
  {
    id: "zscaler",
    name: "Zscaler",
    type: "Pure-play",
    logo: "ZS",
    winRateVsUs: 35,
    trend: [28, 30, 32, 33, 34, 36, 35, 36, 35],
    dealsContested: 16,
    avgDiscount: 22,
    threatLevel: "Moderate",
    strengths: ["Cloud-native SSE leader", "Strong analyst position", "Direct cloud buyer pull"],
    weaknesses: ["Premium pricing", "Limited firewall/OT story", "Needs SI for delivery"],
    playbook: {
      title: "Countering Zscaler",
      moves: [
        "Offer Palo Alto Prisma as integrated alternative",
        "Bundle delivery + managed ops Zscaler can't provide alone",
        "Compete on platform consolidation, not point SSE",
      ],
    },
    verticalStrength: { BFSI: 60, Conglomerate: 64, Manufacturing: 44, "Public Sector": 40 },
  },
];

// Win/Loss reasons aggregated across last 4 quarters
export const lossReasons = [
  { reason: "Lost on price / undercut", share: 34, trend: "up" as const },
  { reason: "OEM went direct", share: 21, trend: "up" as const },
  { reason: "Incumbent advantage", share: 18, trend: "flat" as const },
  { reason: "Delivery confidence concerns", share: 14, trend: "down" as const },
  { reason: "Weaker exec relationship", share: 8, trend: "down" as const },
  { reason: "Slow response / process", share: 5, trend: "flat" as const },
];

export const winLossTrend = [
  { q: "Q3 '25", wins: 18, losses: 11 },
  { q: "Q4 '25", wins: 22, losses: 13 },
  { q: "Q1 '26", wins: 26, losses: 12 },
  { q: "Q2 '26", wins: 31, losses: 14 },
];

// Heatmap — our win rate by vertical x competitor (higher = we win more)
export const heatmap = {
  verticals: ["BFSI", "Conglomerate", "Manufacturing", "Public Sector"],
  competitors: ["Cisco", "Fortinet", "TCS", "Wipro", "Zscaler"],
  data: [
    [58, 62, 69, 76, 64], // BFSI
    [66, 71, 60, 70, 58], // Conglomerate
    [48, 52, 64, 68, 72], // Manufacturing
    [44, 58, 62, 66, 78], // Public Sector
  ],
};

export const pricingIntel = [
  { competitor: "Cisco", product: "Umbrella SASE", typicalDiscount: "30–38%", note: "Bundles with existing network spend to mask security premium" },
  { competitor: "Fortinet", product: "FortiGate NGFW", typicalDiscount: "38–45%", note: "Going direct on renewals; floor pricing on hardware" },
  { competitor: "Zscaler", product: "ZIA + ZPA", typicalDiscount: "18–25%", note: "Holds price; competes on analyst leadership" },
  { competitor: "TCS", product: "Managed SOC", typicalDiscount: "22–28%", note: "Cross-subsidizes from IT outsourcing contracts" },
];
