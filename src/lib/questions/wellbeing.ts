export type WellbeingGroup = "stress" | "satisfaction" | "meaning" | "affect" | "attention";

export interface WellbeingItem {
  id: number;
  group: WellbeingGroup;
  text: string;
  scale: "freq0-4" | "agree1-7" | "freq1-5";
  reversed?: boolean;
  positive?: boolean;
  attentionCheck?: boolean;
  expectedValue?: number;
}

export const WELLBEING_ITEMS: WellbeingItem[] = [
  { id: 1, group: "stress", text: "In the last month, how often have you been upset because of something that happened unexpectedly?", scale: "freq0-4" },
  { id: 2, group: "stress", text: "In the last month, how often have you felt that you were unable to control the important things in your life?", scale: "freq0-4" },
  { id: 3, group: "stress", text: "In the last month, how often have you felt nervous and stressed?", scale: "freq0-4" },
  { id: 4, group: "stress", text: "In the last month, how often have you felt confident about your ability to handle your personal problems?", scale: "freq0-4", reversed: true },
  { id: 5, group: "stress", text: "In the last month, how often have you felt that things were going your way?", scale: "freq0-4", reversed: true },
  { id: 6, group: "stress", text: "In the last month, how often have you found that you could not cope with all the things that you had to do?", scale: "freq0-4" },
  { id: 7, group: "stress", text: "In the last month, how often have you been able to control irritations in your life?", scale: "freq0-4", reversed: true },
  { id: 8, group: "stress", text: "In the last month, how often have you felt that you were on top of things?", scale: "freq0-4", reversed: true },
  { id: 9, group: "stress", text: "In the last month, how often have you been angered because of things that were outside of your control?", scale: "freq0-4" },
  { id: 10, group: "stress", text: "In the last month, how often have you felt difficulties were piling up so high that you could not overcome them?", scale: "freq0-4" },
  { id: 11, group: "satisfaction", text: "In most ways my life is close to my ideal.", scale: "agree1-7" },
  { id: 12, group: "satisfaction", text: "The conditions of my life are excellent.", scale: "agree1-7" },
  { id: 13, group: "satisfaction", text: "I am satisfied with my life.", scale: "agree1-7" },
  { id: 14, group: "satisfaction", text: "So far I have gotten the important things I want in life.", scale: "agree1-7" },
  { id: 15, group: "satisfaction", text: "If I could live my life over, I would change almost nothing.", scale: "agree1-7" },
  { id: 16, group: "meaning", text: "I understand my life's meaning.", scale: "agree1-7" },
  { id: 17, group: "meaning", text: "My life has a clear sense of purpose.", scale: "agree1-7" },
  { id: 18, group: "meaning", text: "I have a good sense of what makes my life meaningful.", scale: "agree1-7" },
  { id: 19, group: "meaning", text: "My life has no clear purpose.", scale: "agree1-7", reversed: true },
  { id: 20, group: "meaning", text: "I have found a satisfying life purpose.", scale: "agree1-7" },
  { id: 21, group: "affect", text: "In the past two weeks, how often did you feel interested?", scale: "freq1-5", positive: true },
  { id: 22, group: "affect", text: "In the past two weeks, how often did you feel excited?", scale: "freq1-5", positive: true },
  { id: 23, group: "affect", text: "In the past two weeks, how often did you feel strong?", scale: "freq1-5", positive: true },
  { id: 24, group: "affect", text: "In the past two weeks, how often did you feel enthusiastic?", scale: "freq1-5", positive: true },
  { id: 25, group: "affect", text: "In the past two weeks, how often did you feel proud?", scale: "freq1-5", positive: true },
  { id: 26, group: "affect", text: "In the past two weeks, how often did you feel distressed?", scale: "freq1-5" },
  { id: 27, group: "affect", text: "In the past two weeks, how often did you feel upset?", scale: "freq1-5" },
  { id: 28, group: "affect", text: "In the past two weeks, how often did you feel scared?", scale: "freq1-5" },
  { id: 29, group: "affect", text: "In the past two weeks, how often did you feel nervous?", scale: "freq1-5" },
  { id: 30, group: "affect", text: "In the past two weeks, how often did you feel afraid?", scale: "freq1-5" },
  { id: 31, group: "attention", text: "This is an attention check - please select 'Slightly agree' (4).", scale: "agree1-7", attentionCheck: true, expectedValue: 4 },
  { id: 32, group: "attention", text: "This is an attention check - please select 'Slightly disagree' (3).", scale: "agree1-7", attentionCheck: true, expectedValue: 3 },
];

export const WELLBEING_GROUPS: Array<{ key: WellbeingGroup; label: string; labelZh: string; labelJa: string; desc: string; descZh: string; descJa: string }> = [
  { key: "stress", label: "Perceived Stress", labelZh: "感知压力", labelJa: "知覚ストレス", desc: "PSS-10 style items about the last month.", descZh: "基于 PSS-10 改编，回顾过去一个月。", descJa: "PSS-10スタイルの項目。この1か月を振り返ります。" },
  { key: "satisfaction", label: "Life Satisfaction", labelZh: "生活满意度", labelJa: "生活満足度", desc: "SWLS-style items about overall life evaluation.", descZh: "基于 SWLS 改编，评估整体生活。", descJa: "SWLSスタイルの項目。人生全体を評価します。" },
  { key: "meaning", label: "Meaning in Life", labelZh: "生命意义感", labelJa: "人生の意味", desc: "Presence-of-meaning items.", descZh: "改编自意义感量表。", descJa: "人生の意味の存在感に関する項目。" },
  { key: "affect", label: "Emotional Balance", labelZh: "情绪平衡", labelJa: "感情のバランス", desc: "Positive and negative affect over the past two weeks.", descZh: "基于 PANAS 改编，回顾过去两周。", descJa: "PANASスタイルの項目。この2週間を振り返ります。" },
  { key: "attention", label: "Attention Checks", labelZh: "注意力校验", labelJa: "注意確認", desc: "Instructed-response items that verify careful reading.", descZh: "指令式作答题，用于确认认真阅读。", descJa: "丁寧に読んでいるかを確認する項目です。" },
];
