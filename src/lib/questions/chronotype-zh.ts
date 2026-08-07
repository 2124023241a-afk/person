import type { ChronotypeItem } from "./chronotype.ts";

export const chronotypeItemsZh: Record<number, string> = {
  1: "我在醒来后的最初几小时状态最好。",
  2: "深夜我依然清醒高效。",
  3: "即使没有闹钟，我也能自然早起。",
  4: "我的精力高峰在晚上 9 点以后。",
  5: "比起晚间活动，我更喜欢上午开会。",
  6: "我可以毫不费力地专注到午夜。",
  7: "即使周末我也会早睡。",
  8: "醒来后我会昏沉很久。",
  9: "比起晚上，我更愿意早上锻炼。",
  10: "我在夜晚最有创造力。",
  11: "我的生物钟自然跟随日照节律。",
  12: "我经常忘记时间并熬夜。",
};

export const chronotypeItemsJa: Record<number, string> = {
  1: "目覚めてから最初の数時間が最も調子が良い。",
  2: "夜遅くでも頭が冴えて生産的だ。",
  3: "目覚ましがなくても自然に早く起きられる。",
  4: "エネルギーのピークは夜9時以降だ。",
  5: "夜のイベントより朝の会議の方が好きだ。",
  6: "深夜までそれほど苦労せず集中できる。",
  7: "週末でも早く寝る。",
  8: "起きた後、長い間ぼんやりしている。",
  9: "夜より朝に運動したい。",
  10: "夜に最も創造性が発揮される。",
  11: "体内時計は自然と太陽のリズムに従う。",
  12: "時間を忘れて夜更かしすることが多い。",
};

export const CHRONOTYPE_LABELS: Record<string, { en: string; zh: string; ja: string }> = {
  morning: { en: "Morning Type", zh: "清晨型", ja: "朝型" },
  intermediate: { en: "Intermediate Type", zh: "中间型", ja: "中間型" },
  evening: { en: "Evening Type", zh: "夜晚型", ja: "夜型" },
};

export type ChronotypeItemZh = ChronotypeItem;
