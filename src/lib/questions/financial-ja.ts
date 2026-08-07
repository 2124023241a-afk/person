export const FINANCIAL_FIELDS_JA: Record<string, { label: string; unit?: string }> = {
  emergencyFundMonths: { label: "緊急資金（支出の月数）", unit: "ヶ月" },
  savingsRatePercent: { label: "貯蓄率（収入の%）", unit: "%" },
  debtToIncomePercent: { label: "負債収入比率（%）", unit: "%" },
  monthlySurplusPercent: { label: "毎月の余剰（収入の%）", unit: "%" },
  incomeStability: { label: "収入の安定性" },
  budgetTracking: { label: "家計簿と予算管理" },
  insuranceCoverage: { label: "保険のカバレッジ" },
  contingencyPlan: { label: "緊急時の対応計画" },
  financialStress: { label: "金銭的なストレス" },
  investmentDiversification: { label: "投資の分散" },
  longTermPlan: { label: "長期的な資金計画" },
  retirementPlanning: { label: "老後資金計画" },
};

export const FINANCIAL_GROUPS_JA: Record<string, string> = {
  buffer: "緊急余力",
  cashflow: "キャッシュフロー",
  protection: "保障と安心",
  progress: "長期的な資産形成",
};
