export type FinancialGroup = "buffer" | "cashflow" | "protection" | "progress";

export type FinancialFieldType = "number" | "scale";

export interface FinancialFieldDef {
  key: string;
  labelEn: string;
  labelZh: string;
  unitEn?: string;
  unitZh?: string;
  type: FinancialFieldType;
  min?: number;
  max?: number;
  step?: number;
  group: FinancialGroup;
  reverse?: boolean;
}

export const FINANCIAL_GROUPS: Array<{ key: FinancialGroup; en: string; zh: string; ja: string }> = [
  { key: "buffer", en: "Buffer", zh: "应急缓冲", ja: "緊急余力" },
  { key: "cashflow", en: "Cashflow", zh: "现金流", ja: "キャッシュフロー" },
  { key: "protection", en: "Protection", zh: "保障与安全感", ja: "保障と安心" },
  { key: "progress", en: "Progress", zh: "长期积累", ja: "長期的な資産形成" },
];

export const FINANCIAL_FIELDS: FinancialFieldDef[] = [
  { key: "emergencyFundMonths", labelEn: "Emergency fund (months of expenses)", labelZh: "应急储备（可覆盖几个月支出）", unitEn: "months", unitZh: "个月", type: "number", min: 0, max: 24, step: 0.5, group: "buffer" },
  { key: "savingsRatePercent", labelEn: "Savings rate (% of income)", labelZh: "储蓄率（收入百分比）", unitEn: "%", unitZh: "%", type: "number", min: 0, max: 100, group: "buffer" },
  { key: "debtToIncomePercent", labelEn: "Debt-to-income ratio (%)", labelZh: "负债收入比（%）", unitEn: "%", unitZh: "%", type: "number", min: 0, max: 300, group: "buffer" },
  { key: "monthlySurplusPercent", labelEn: "Monthly surplus (% of income)", labelZh: "每月结余（收入百分比）", unitEn: "%", unitZh: "%", type: "number", min: 0, max: 100, group: "cashflow" },
  { key: "incomeStability", labelEn: "Income stability", labelZh: "收入稳定性", type: "scale", group: "cashflow" },
  { key: "budgetTracking", labelEn: "Budget tracking", labelZh: "记账与预算习惯", type: "scale", group: "cashflow" },
  { key: "insuranceCoverage", labelEn: "Insurance coverage", labelZh: "保险覆盖程度", type: "scale", group: "protection" },
  { key: "contingencyPlan", labelEn: "Contingency plan", labelZh: "应急计划准备", type: "scale", group: "protection" },
  { key: "financialStress", labelEn: "Financial stress", labelZh: "财务压力", type: "scale", group: "protection", reverse: true },
  { key: "investmentDiversification", labelEn: "Investment diversification", labelZh: "投资分散程度", type: "scale", group: "progress" },
  { key: "longTermPlan", labelEn: "Long-term financial plan", labelZh: "长期财务规划", type: "scale", group: "progress" },
  { key: "retirementPlanning", labelEn: "Retirement planning", labelZh: "养老规划", type: "scale", group: "progress" },
];

export const FINANCIAL_FIELD_KEYS = FINANCIAL_FIELDS.map((f) => f.key);
