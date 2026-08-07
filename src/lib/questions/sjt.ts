export type SjtDomain = "communication" | "conflict" | "execution" | "collaboration" | "customer" | "delegation";

export interface SjtScenario {
  id: number;
  domain: SjtDomain;
  situation: string;
  options: string[];
  best: number;
}

export const SJT_DOMAINS: Array<{ key: SjtDomain; label: string; labelZh: string; labelJa: string }> = [
  { key: "communication", label: "Communication", labelZh: "沟通表达", labelJa: "コミュニケーション" },
  { key: "conflict", label: "Conflict", labelZh: "冲突处理", labelJa: "対立" },
  { key: "execution", label: "Execution", labelZh: "执行推进", labelJa: "実行" },
  { key: "collaboration", label: "Collaboration", labelZh: "团队协作", labelJa: "コラボレーション" },
  { key: "customer", label: "Customer", labelZh: "客户应对", labelJa: "顧客対応" },
  { key: "delegation", label: "Delegation", labelZh: "授权分工", labelJa: "委任" },
];

export const SJT_SCENARIOS: SjtScenario[] = [
  {
    id: 1,
    domain: "communication",
    situation: "A colleague misunderstood your short email and replied sharply, copying the team.",
    options: [
      "Reply immediately to defend your original message.",
      "Ask the team to ignore the misunderstanding.",
      "Clarify your intent in one short, neutral message and offer to talk.",
      "Wait for the colleague to realize the mistake.",
    ],
    best: 2,
  },
  {
    id: 2,
    domain: "conflict",
    situation: "Two teammates disagree loudly during a meeting and the discussion is going in circles.",
    options: [
      "Let them keep talking until one gives in.",
      "Separate the problem from the people and propose a structured discussion with time limits.",
      "Suggest postponing the meeting to avoid tension.",
      "Decide for them to keep the meeting moving.",
    ],
    best: 1,
  },
  {
    id: 3,
    domain: "execution",
    situation: "You have a tight deadline, and a new urgent request arrives from your manager.",
    options: [
      "Drop your current task and start the new request immediately.",
      "Hide the conflict and try to do both perfectly.",
      "Clarify the priority of the new request and renegotiate the original deadline.",
      "Ask a teammate to finish the new request without checking.",
    ],
    best: 2,
  },
  {
    id: 4,
    domain: "collaboration",
    situation: "A quiet teammate has valuable expertise but rarely speaks in group discussions.",
    options: [
      "Let them stay quiet; speaking is their choice.",
      "Ask them directly for their view on the current question.",
      "Praise them publicly so they feel encouraged.",
      "Assign their part of the work to someone more talkative.",
    ],
    best: 1,
  },
  {
    id: 5,
    domain: "customer",
    situation: "A customer is upset because their order is delayed again.",
    options: [
      "Explain that delays are out of your control.",
      "Promise a very early delivery date to calm them down.",
      "Acknowledge the frustration, state the real next step, and give a realistic timeline.",
      "Avoid the conversation until the issue is resolved.",
    ],
    best: 2,
  },
  {
    id: 6,
    domain: "delegation",
    situation: "You are overloaded, and a capable teammate has capacity this week.",
    options: [
      "Keep the work yourself because it is faster to do it.",
      "Delegate the whole task with no follow-up.",
      "Delegate part of the work with clear expectations and a brief check-in.",
      "Ask your manager to reassign all your tasks.",
    ],
    best: 2,
  },
];
