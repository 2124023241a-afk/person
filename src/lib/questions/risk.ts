export type RiskDomain = "financial" | "health" | "recreational" | "social" | "ethical";

export interface RiskItem {
  id: number;
  domain: RiskDomain;
  text: string;
}

export const RISK_DOMAINS: Array<{ key: RiskDomain; label: string; labelZh: string }> = [
  { key: "financial", label: "Financial", labelZh: "财务" },
  { key: "health", label: "Health & Safety", labelZh: "健康与安全" },
  { key: "recreational", label: "Recreational", labelZh: "休闲冒险" },
  { key: "social", label: "Social", labelZh: "社交" },
  { key: "ethical", label: "Ethical", labelZh: "道德" },
];

export const RISK_ITEMS: RiskItem[] = [
  { id: 1, domain: "financial", text: "Investing 10% of your annual income in a volatile stock." },
  { id: 2, domain: "financial", text: "Lending a friend $500 with no written agreement." },
  { id: 3, domain: "financial", text: "Taking a job with high upside but unstable income." },
  { id: 4, domain: "financial", text: "Spending a month's savings on an uncertain opportunity." },
  { id: 5, domain: "health", text: "Skipping sleep repeatedly to hit a deadline." },
  { id: 6, domain: "health", text: "Ignoring a persistent physical symptom for weeks." },
  { id: 7, domain: "health", text: "Trying a risky diet without research." },
  { id: 8, domain: "health", text: "Doing intense exercise without warming up." },
  { id: 9, domain: "recreational", text: "Going on a spontaneous trip with no plan." },
  { id: 10, domain: "recreational", text: "Trying an extreme sport with no prior training." },
  { id: 11, domain: "recreational", text: "Exploring an unfamiliar area alone at night." },
  { id: 12, domain: "recreational", text: "Betting money on an unfamiliar game." },
  { id: 13, domain: "social", text: "Speaking up against the majority in a meeting." },
  { id: 14, domain: "social", text: "Asking for a big favor from someone you barely know." },
  { id: 15, domain: "social", text: "Publicly disagreeing with a senior person." },
  { id: 16, domain: "social", text: "Moving to a new city without a job." },
  { id: 17, domain: "ethical", text: "Keeping a friend's secret that hurts others." },
  { id: 18, domain: "ethical", text: "Exaggerating experience on a resume." },
  { id: 19, domain: "ethical", text: "Using a rules-breaking shortcut to meet a deadline." },
  { id: 20, domain: "ethical", text: "Sharing confidential information to win a client." },
];
