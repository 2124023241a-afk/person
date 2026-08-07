export type InterpersonalGroup = "empathy" | "conflict" | "attention";
export type EmpathySubscale = "perspectiveTaking" | "empathicConcern" | "personalDistress" | "fantasy";
export type ConflictStyle = "competing" | "collaborating" | "compromising" | "avoiding" | "accommodating";

export interface InterpersonalItem {
  id: number;
  group: InterpersonalGroup;
  subscale?: EmpathySubscale;
  style?: ConflictStyle;
  text: string;
  reversed?: boolean;
  attentionCheck?: boolean;
  expectedValue?: number;
}

export const INTERPERSONAL_ITEMS: InterpersonalItem[] = [
  { id: 1, group: "empathy", subscale: "perspectiveTaking", text: "I try to look at everybody's side of a disagreement before I make a decision." },
  { id: 2, group: "empathy", subscale: "perspectiveTaking", text: "I sometimes find it difficult to see things from the other person's point of view.", reversed: true },
  { id: 3, group: "empathy", subscale: "perspectiveTaking", text: "Before criticizing somebody, I try to imagine how I would feel in their place." },
  { id: 4, group: "empathy", subscale: "empathicConcern", text: "I often have tender, concerned feelings for people less fortunate than me." },
  { id: 5, group: "empathy", subscale: "empathicConcern", text: "Other people's misfortunes do not usually disturb me a great deal.", reversed: true },
  { id: 6, group: "empathy", subscale: "empathicConcern", text: "I am often quite touched by things that I see happen." },
  { id: 7, group: "empathy", subscale: "personalDistress", text: "I sometimes feel helpless when I am in the middle of a very emotional situation." },
  { id: 8, group: "empathy", subscale: "personalDistress", text: "Being in a tense emotional situation scares me." },
  { id: 9, group: "empathy", subscale: "personalDistress", text: "I tend to stay calm when I am with people who are upset.", reversed: true },
  { id: 10, group: "empathy", subscale: "fantasy", text: "I really get involved with the feelings of the characters in a novel." },
  { id: 11, group: "empathy", subscale: "fantasy", text: "I daydream and fantasize about things that might happen to me." },
  { id: 12, group: "empathy", subscale: "fantasy", text: "After seeing a play or movie, I have felt as though I were one of the characters." },
  { id: 13, group: "conflict", style: "competing", text: "When we disagree, I push for my own approach even if it creates tension." },
  { id: 14, group: "conflict", style: "competing", text: "I stand firm and try to win the argument." },
  { id: 15, group: "conflict", style: "collaborating", text: "I try to work with the other person to find a solution that fully meets both needs." },
  { id: 16, group: "conflict", style: "collaborating", text: "I invest time in discussing the problem until we find a joint answer." },
  { id: 17, group: "conflict", style: "compromising", text: "I usually try to meet in the middle when we disagree." },
  { id: 18, group: "conflict", style: "compromising", text: "I accept a fair split rather than insisting on everything I want." },
  { id: 19, group: "conflict", style: "avoiding", text: "I often postpone or withdraw from difficult conflicts." },
  { id: 20, group: "conflict", style: "avoiding", text: "I keep quiet when I sense a disagreement to avoid trouble." },
  { id: 21, group: "conflict", style: "accommodating", text: "I let the other person's preferences win to keep the relationship smooth." },
  { id: 22, group: "conflict", style: "accommodating", text: "I give in quickly when I see the other person really cares." },
  { id: 23, group: "attention", text: "This is an attention check - please select 'Agree' (4).", attentionCheck: true, expectedValue: 4 },
  { id: 24, group: "attention", text: "This is an attention check - please select 'Disagree' (2).", attentionCheck: true, expectedValue: 2 },
];

export const CONFLICT_STYLES: Array<{ key: ConflictStyle; label: string; labelZh: string }> = [
  { key: "competing", label: "Competing", labelZh: "竞争" },
  { key: "collaborating", label: "Collaborating", labelZh: "协作" },
  { key: "compromising", label: "Compromising", labelZh: "折中" },
  { key: "avoiding", label: "Avoiding", labelZh: "回避" },
  { key: "accommodating", label: "Accommodating", labelZh: "迁就" },
];

export const EMPATHY_SUBSCALES: Array<{ key: EmpathySubscale; label: string; labelZh: string }> = [
  { key: "perspectiveTaking", label: "Perspective Taking", labelZh: "观点采择" },
  { key: "empathicConcern", label: "Empathic Concern", labelZh: "共情关心" },
  { key: "personalDistress", label: "Personal Distress", labelZh: "个人困扰" },
  { key: "fantasy", label: "Fantasy", labelZh: "想象卷入" },
];
