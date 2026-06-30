export type Recommendation = "Fight This Deal" | "Pursue" | "Proceed with Caution" | "Walk Away";

export interface DealFactor {
  label: string;
  impact: "positive" | "negative" | "neutral";
  weight: number; // 0-100 contribution
  note: string;
}

export interface Deal {
  id: string;
  name: string;
  customer: string;
  customerLogo: string;
  oem: string;
  value: number;
  margin: number; // %
  stage: string;
  closeDate: string;
  owner: string;
  score: number;
  recommendation: Recommendation;
  confidence: number;
  vertical: string;
  rationale: string;
  factors: DealFactor[];
  metrics: {
    marginQuality: number;
    strategicFit: number;
    collectionRisk: number; // lower is better, displayed inverted
    deliveryComplexity: number; // lower is better
    competitivePressure: number; // lower is better
    oemSupport: number;
  };
  similarDeals: { name: string; outcome: "Won" | "Lost"; reason: string }[];
}

export const deals: Deal[] = [
  {
    id: "d1",
    name: "Branch Security Expansion — Phase 3",
    customer: "HDFC Bank",
    customerLogo: "HD",
    oem: "Palo Alto",
    value: 86000000,
    margin: 31,
    stage: "Negotiation",
    closeDate: "Jul 2026",
    owner: "Mehek Thareja",
    score: 92,
    recommendation: "Fight This Deal",
    confidence: 94,
    vertical: "BFSI",
    rationale:
      "Exceptional deal. High margin protected by OEM co-funding, expansion of an entrenched Zero Trust footprint, and minimal collection risk with a top-tier private bank. The only watch-item is Cisco's late SASE lobbying — winnable with a focused battlecard. LIN recommends full commercial and pre-sales investment.",
    factors: [
      { label: "High Margin", impact: "positive", weight: 24, note: "31% blended margin, well above BFSI benchmark of 22%" },
      { label: "OEM Funding", impact: "positive", weight: 22, note: "Palo Alto committed 8% co-fund + deal registration locked" },
      { label: "Expansion Opportunity", impact: "positive", weight: 20, note: "Extends existing 740-branch deployment to full estate" },
      { label: "Low Collection Risk", impact: "positive", weight: 16, note: "HDFC pays in 31 days avg; zero overdue history" },
      { label: "Cisco SASE lobbying", impact: "negative", weight: 10, note: "Network team evaluating alternative — battlecard ready" },
    ],
    metrics: {
      marginQuality: 88,
      strategicFit: 95,
      collectionRisk: 12,
      deliveryComplexity: 28,
      competitivePressure: 38,
      oemSupport: 92,
    },
    similarDeals: [
      { name: "Axis Branch Security", outcome: "Won", reason: "OEM funding + reference selling" },
      { name: "Kotak Zero Trust", outcome: "Won", reason: "Incumbent expansion" },
    ],
  },
  {
    id: "d2",
    name: "Legacy DC Hardware Refresh",
    customer: "Tata Steel",
    customerLogo: "TS",
    oem: "Generic",
    value: 41000000,
    margin: 8,
    stage: "Qualified",
    closeDate: "Aug 2026",
    owner: "Arjun Reddy",
    score: 36,
    recommendation: "Walk Away",
    confidence: 88,
    vertical: "Manufacturing",
    rationale:
      "Low-quality opportunity. Thin 8% margin on commoditized hardware, high logistics and delivery cost to a remote plant, and weak strategic fit with Lauren's security-led portfolio. Three vendors already quoting at floor pricing. LIN recommends declining or repositioning toward a managed security wrap.",
    factors: [
      { label: "Low Margin", impact: "negative", weight: 28, note: "8% margin — below the 15% viability floor" },
      { label: "High Delivery Cost", impact: "negative", weight: 24, note: "Remote Jamshedpur site, multi-phase racking & stacking" },
      { label: "Weak Strategic Fit", impact: "negative", weight: 22, note: "Commodity hardware, no security attach, no recurring revenue" },
      { label: "Price War", impact: "negative", weight: 14, note: "3 vendors at floor pricing; race to the bottom" },
      { label: "Existing relationship", impact: "positive", weight: 12, note: "Could protect a strategic account if repositioned" },
    ],
    metrics: {
      marginQuality: 20,
      strategicFit: 24,
      collectionRisk: 34,
      deliveryComplexity: 82,
      competitivePressure: 78,
      oemSupport: 18,
    },
    similarDeals: [
      { name: "JSW Hardware Refresh", outcome: "Lost", reason: "Undercut on price, no differentiation" },
      { name: "Vedanta DC Refresh", outcome: "Lost", reason: "Margin too thin to defend" },
    ],
  },
  {
    id: "d3",
    name: "Group CNAPP Standardization",
    customer: "Reliance Industries",
    customerLogo: "RI",
    oem: "Microsoft",
    value: 140000000,
    margin: 27,
    stage: "Proposal",
    closeDate: "Sep 2026",
    owner: "Arjun Reddy",
    score: 89,
    recommendation: "Fight This Deal",
    confidence: 91,
    vertical: "Conglomerate",
    rationale:
      "Marquee strategic deal. Sole-source positioning on a group-wide standard with strong executive sponsorship and dual OEM funding from AWS and Microsoft. Large delivery scope is the main risk — de-risk with a phased rollout and a dedicated delivery pod. Worth maximum investment.",
    factors: [
      { label: "Sole-source positioning", impact: "positive", weight: 26, note: "No active competitor in the standardization process" },
      { label: "Dual OEM Funding", impact: "positive", weight: 22, note: "AWS + Microsoft co-investment in pilot & rollout" },
      { label: "Strategic Anchor", impact: "positive", weight: 20, note: "Sets group-wide standard across Jio, Retail, O2C" },
      { label: "Executive Sponsorship", impact: "positive", weight: 16, note: "Group CDO is economic buyer and champion" },
      { label: "Delivery Scale Risk", impact: "negative", weight: 16, note: "Largest scope Lauren has delivered — needs phased plan" },
    ],
    metrics: {
      marginQuality: 80,
      strategicFit: 97,
      collectionRisk: 16,
      deliveryComplexity: 64,
      competitivePressure: 22,
      oemSupport: 94,
    },
    similarDeals: [
      { name: "Adani Multi-cloud CNAPP", outcome: "Won", reason: "Reference architecture + OEM funding" },
    ],
  },
  {
    id: "d4",
    name: "FortiGate Refresh + Managed Services",
    customer: "ICICI Bank",
    customerLogo: "IC",
    oem: "Fortinet",
    value: 52000000,
    margin: 19,
    stage: "At Risk",
    closeDate: "Aug 2026",
    owner: "Mehek Thareja",
    score: 61,
    recommendation: "Proceed with Caution",
    confidence: 79,
    vertical: "BFSI",
    rationale:
      "Defensible but threatened. Fortinet's direct team is pricing aggressively and our champion has moved on. Margin is acceptable and the managed-services attach improves stickiness, but win probability hinges on CISO re-engagement. LIN recommends pursuing with a retention battlecard and OEM partner pressure — do not over-invest until sponsorship is re-secured.",
    factors: [
      { label: "Managed Services Attach", impact: "positive", weight: 22, note: "Recurring revenue improves lifetime margin" },
      { label: "Acceptable Margin", impact: "positive", weight: 18, note: "19% blended; defensible with services" },
      { label: "Champion Departed", impact: "negative", weight: 24, note: "Sponsor moved to Group Risk in March" },
      { label: "OEM Direct Pressure", impact: "negative", weight: 22, note: "Fortinet direct undercutting on hardware" },
      { label: "Budget Pressure", impact: "negative", weight: 14, note: "Customer signalling capex constraints" },
    ],
    metrics: {
      marginQuality: 58,
      strategicFit: 62,
      collectionRisk: 28,
      deliveryComplexity: 40,
      competitivePressure: 72,
      oemSupport: 48,
    },
    similarDeals: [
      { name: "Yes Bank FortiGate Refresh", outcome: "Lost", reason: "OEM went direct on renewal" },
      { name: "IndusInd Managed Firewall", outcome: "Won", reason: "Services attach + exec relationship" },
    ],
  },
  {
    id: "d5",
    name: "Nationwide SOC RFP",
    customer: "State Bank of India",
    customerLogo: "SB",
    oem: "Palo Alto",
    value: 78000000,
    margin: 21,
    stage: "Tender",
    closeDate: "Oct 2026",
    owner: "Mehek Thareja",
    score: 74,
    recommendation: "Pursue",
    confidence: 83,
    vertical: "BFSI",
    rationale:
      "Strong public-sector opportunity. L1 technical positioning, Palo Alto co-funding, and RBI-compliance tailwinds make this winnable at viable margin despite tender pricing pressure. Procurement complexity and long cycle are the trade-offs. LIN recommends a disciplined, compliance-led bid.",
    factors: [
      { label: "L1 Technical Positioning", impact: "positive", weight: 24, note: "Strongest technical score in pre-qualification" },
      { label: "RBI Compliance Tailwind", impact: "positive", weight: 20, note: "Regulatory mandate is the primary buying driver" },
      { label: "OEM Co-funding", impact: "positive", weight: 18, note: "Palo Alto supporting tender pricing" },
      { label: "Tender Price Pressure", impact: "negative", weight: 20, note: "GeM lowest-bid dynamics compress margin" },
      { label: "Long Procurement Cycle", impact: "negative", weight: 18, note: "PSU approvals extend close to Q4" },
    ],
    metrics: {
      marginQuality: 64,
      strategicFit: 78,
      collectionRisk: 22,
      deliveryComplexity: 56,
      competitivePressure: 58,
      oemSupport: 84,
    },
    similarDeals: [
      { name: "Bank of Baroda SOC", outcome: "Won", reason: "Compliance-led, L1 positioning" },
      { name: "PNB Managed SOC", outcome: "Lost", reason: "Outbid on commercials" },
    ],
  },
  {
    id: "d6",
    name: "OT/ICS Security Program",
    customer: "Adani Group",
    customerLogo: "AD",
    oem: "Fortinet",
    value: 61000000,
    margin: 23,
    stage: "On Hold",
    closeDate: "Q4 2026",
    owner: "Arjun Reddy",
    score: 48,
    recommendation: "Proceed with Caution",
    confidence: 74,
    vertical: "Infrastructure",
    rationale:
      "Promising but stalled. Healthy margin and strong portfolio fit on OT security, but budget has been deferred and prior delivery overran, denting trust. The Mundra pilot is the decisive lever. LIN recommends conditional pursuit — gate further investment on a measurable pilot win.",
    factors: [
      { label: "Healthy Margin", impact: "positive", weight: 20, note: "23% on OT-specialized scope" },
      { label: "Portfolio Fit", impact: "positive", weight: 18, note: "Aligns with growing OT/ICS practice" },
      { label: "Budget Deferred", impact: "negative", weight: 24, note: "Capex reprioritized to renewables in H2" },
      { label: "Prior Delivery Overran", impact: "negative", weight: 22, note: "Last project slipped 6 weeks — trust impact" },
      { label: "Incumbent Honeywell", impact: "negative", weight: 16, note: "Entrenched OT incumbent at the ports" },
    ],
    metrics: {
      marginQuality: 66,
      strategicFit: 70,
      collectionRisk: 38,
      deliveryComplexity: 68,
      competitivePressure: 62,
      oemSupport: 70,
    },
    similarDeals: [
      { name: "L&T OT Segmentation", outcome: "Won", reason: "Pilot-led, measurable downtime reduction" },
      { name: "JSW OT Security", outcome: "Lost", reason: "Incumbent defended, delivery concerns" },
    ],
  },
];

export const recColors: Record<Recommendation, { tone: "emerald" | "amber" | "rose" | "lin"; hex: string }> = {
  "Fight This Deal": { tone: "emerald", hex: "#34d399" },
  Pursue: { tone: "lin", hex: "#7c6cff" },
  "Proceed with Caution": { tone: "amber", hex: "#fbbf24" },
  "Walk Away": { tone: "rose", hex: "#fb7185" },
};
