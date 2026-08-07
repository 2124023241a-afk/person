"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import ScoreShareCard from "@/components/score-share-card";
import { useI18n, useLang } from "@/lib/i18n";
import { funTypeLabel } from "@/lib/fun-labels";
import { showConfirm } from "@/lib/toast";
import {
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer,
} from "recharts";
import {
  Activity,
  ArrowRight,
  Brain,
  Briefcase,
  Compass,
  Crown,
  Download,
  Gauge,
  GraduationCap,
  HeartHandshake,
  FolderKanban,
  Lock,
  Puzzle,
  Ruler,
  ShieldCheck,
  Sparkles,
  Sprout,
  Sunrise,
  Target,
  Trash2,
  TrendingDown,
  TrendingUp,
  UserRound,
  Zap,
} from "lucide-react";

interface AssessmentRow {
  key: string;
  labelEn: string;
  labelZh: string;
  done: boolean;
  score: number;
  trend: number | null;
  level: "high" | "medium" | "low";
  href: string;
}
interface TalentRow { key: string; nameEn: string; nameZh: string; fitScore: number; }
interface ResilienceData {
  done: boolean;
  growthMindset: number;
  learningAgility: number;
  resilience: number;
  perseverance: number;
}
interface LifestyleData {
  done: boolean;
  energyIndex: number;
  sleepScore: number;
  activityScore: number;
  recoveryScore: number;
  loadScore: number;
}
interface FinancialData {
  done: boolean;
  financialHealthIndex: number;
  bufferScore: number;
  cashflowScore: number;
  protectionScore: number;
  progressScore: number;
}
interface DecisionData {
  done: boolean;
  decisionIndex: number;
  accuracy: number;
  calibrationScore: number;
  timePreferenceScore: number;
}
interface SjtData { done: boolean; overallScore: number; }
interface CriticalThinkingData { done: boolean; overallScore: number; }
interface DiscData { done: boolean; dominant: string; d: number; i: number; s: number; c: number; balance: number; }
interface WellbeingData {
  done: boolean;
  wellbeingIndex: number;
  stressScore: number;
  satisfactionScore: number;
  meaningScore: number;
  emotionalBalance: number;
}
interface InterpersonalData {
  done: boolean;
  empathyBalance: number;
  dominantStyle: string;
  styleBalance: number;
}
interface RiskData {
  done: boolean;
  overallScore: number;
  financialScore: number;
  healthScore: number;
  socialScore: number;
}
interface CognitiveLabData {
  done: boolean;
  overallScore: number;
}
interface NBackData {
  done: boolean;
  score: number;
}
interface ProcessingSpeedData {
  done: boolean;
  score: number;
}
interface TaskSwitchingData {
  done: boolean;
  score: number;
}
interface ChronotypeData {
  done: boolean;
  score: number;
  type: string;
}
interface BrainDominanceData {
  done: boolean;
  leftScore: number;
  rightScore: number;
  type: string;
}
interface LearningStyleData {
  done: boolean;
  visualScore: number;
  auditoryScore: number;
  kinestheticScore: number;
  type: string;
}
interface CharacterStrengthsData {
  done: boolean;
  top: Array<{ labelEn: string; labelZh: string; labelJa: string; score: number }>;
}
interface OverviewData {
  user: { name: string; email: string; plan: "free" | "pro"; isTrial?: boolean; trialEndsAt?: string | null; stripeStatus?: string | null };
  completion: { sixDone: number; mbtiDone: boolean };
  overallScore: number | null;
  pillars: Array<{ key: string; score: number; available: boolean }>;
  assessments: AssessmentRow[];
  mbti: { type: string } | null;
  resilience: ResilienceData;
  lifestyle: LifestyleData;
  financial: FinancialData;
  decision: DecisionData;
  sjt: SjtData;
  criticalThinking: CriticalThinkingData;
  disc: DiscData;
  wellbeing: WellbeingData;
  interpersonal: InterpersonalData;
  risk: RiskData;
  cognitiveLab: CognitiveLabData;
  nBack: NBackData;
  processingSpeed: ProcessingSpeedData;
  taskSwitching: TaskSwitchingData;
  jungian: { done: boolean; dominant: string; secondary: string; blindSpot: string; functionOrder: string };
  chronotype: ChronotypeData;
  brainDominance: BrainDominanceData;
  learningStyle: LearningStyleData;
  characterStrengths: CharacterStrengthsData;
  talent: TalentRow[];
  growth: { inProgress: number; done: number; saved: number };
  shareActive: boolean;
}

const zh = {
  dashboard: "返回",
  title: "个人能力全景",
  subtitle: "六项主线测评与补充档案，汇成一张可探索的个人能力图。",
  completion: "主线完成度",
  mbtiDone: "MBTI 已测",
  overall: "综合能力",
  overallSub: "六项主线加权得分",
  learning: "学习中",
  saved: "已加入",
  doneShort: "已完成",
  plan: "当前方案",
  trialBadge: "试用中",
  trialDays: "剩 {n} 天",
  subscribed: "订阅中",
  radarTitle: "能力全景",
  radarNote: "未完成的测评在图中显示为 0，完成后实时更新。",
  strengthsTitle: "优势亮点",
  gapsTitle: "成长空间",
  noAbilityData: "完成测评后，这里会显示你的优势与成长空间。",
  mbtiTitle: "偏好类型",
  mbtiCta: "查看 MBTI 报告",
  assessmentsTitle: "六大能力",
  report: "报告",
  levelHigh: "较高",
  levelMedium: "中等",
  levelLow: "较低",
  notDone: "未完成",
  talentTitle: "最佳岗位匹配",
  talentCta: "查看人才档案",
  growthTitle: "成长进度",
  growthDesc: "已加入 {saved} 门课程，学习中 {inProgress} 门，已完成 {done} 门。",
  growthCta: "去成长页",
  shareNote: "企业分享链接已开启",
  shareOff: "企业分享链接未开启",
  privacyTitle: "数据与隐私",
  exportData: "导出数据",
  deleteAccount: "删除账号",
  portfolioTitle: "作品集证据",
  portfolioDesc: "用可验证的项目、证书和成果链接支撑企业分享中的能力画像。",
  portfolioCta: "管理作品集",
  normsTitle: "贡献平台常模",
  normsDesc: "允许 MindQuest 匿名使用你的测评分数改进百分位常模。不会分享邮箱或原始答案。",
  normsOn: "已开启贡献",
  normsOff: "未开启",
  deleteConfirm: "确定删除账号和全部测评数据？此操作不可撤销。",
  deleteExportHint: "建议先导出数据；删除后无法恢复。",
  deleteTypeEmail: "输入你的邮箱以确认删除",
  cancel: "取消",
  changePassword: "修改密码",
  hide: "收起",
  currentPasswordLabel: "当前密码",
  newPasswordLabel: "新密码（至少 6 位）",
  save: "保存",
  passwordChanged: "密码已更新。",
  passwordError: "密码修改失败，请检查当前密码。",
  loadError: "无法加载个人数据",
  retry: "重试",
  resilienceTitle: "成长韧性",
  resilienceCta: "查看韧性报告",
  resilienceCtaStart: "去测评",
  lifestyleTitle: "精力与生活方式",
  lifestyleCta: "查看精力报告",
  lifestyleCtaStart: "去评估",
  financialTitle: "财务健康",
  financialCta: "查看财务健康报告",
  financialCtaStart: "去评估",
  decisionName: "决策校准",
  decisionCta: "查看决策报告",
  decisionCtaStart: "去评估",
  sjtName: "工作情境判断",
  criticalThinkingName: "批判性思维",
  nBackName: "工作记忆 N-Back",
  processingSpeedName: "处理速度与一致性",
  taskSwitchingName: "任务切换",
  discName: "工作风格",
  sjtCta: "查看情境报告",
  sjtCtaStart: "去评估",
  wellbeingName: "压力与生活质量",
  wellbeingCta: "查看生活质量报告",
  wellbeingCtaStart: "去评估",
  interpersonalName: "人际与协作",
  interpersonalCta: "查看人际报告",
  interpersonalCtaStart: "去评估",
  riskName: "风险态度",
  riskCta: "查看风险报告",
  riskCtaStart: "去评估",
  labName: "认知实验室",
  labCta: "查看实验室报告",
  labCtaStart: "去做任务",
  chronotypeName: "昼夜节律类型",
  chronotypeCta: "查看生物钟报告",
  chronotypeCtaStart: "去测试",
  brainName: "左右脑优势",
  brainCta: "查看左右脑报告",
  brainCtaStart: "去测试",
  learningName: "感官学习风格",
  learningCta: "查看学习风格报告",
  learningCtaStart: "去测试",
  funTitle: "趣味测试",
  snapshotTitle: "人格快照",
  snapshotSub: "性格、偏好与趣味结果，一眼看完",
  snapshotHint: "完成 MBTI 与趣味测试后，这里会组成你的个人标签。",
  testHubTitle: "测试与档案",
  tabCore: "主线",
  tabLab: "实验室",
  tabArchive: "档案",
  tabFun: "趣味",
  statOverall: "综合能力",
  statCore: "主线完成",
  statTests: "已完成测试",
  statGrowth: "成长进度",
  snapshotMbti: "MBTI",
  snapshotChrono: "生物钟",
  snapshotBrain: "左右脑",
  snapshotLearn: "学习风格",
  snapshotCharacter: "核心优势",
  characterTitle: "品格优势",
  jungianName: "荣格认知功能",
  characterCta: "查看品格优势报告",
  characterCtaStart: "去测评",
  snapshotNotDone: "未测",
  extraTitle: "补充档案",
  labTitle: "客观实验室",
  archiveTitle: "自我档案",
};

const en: typeof zh = {
  dashboard: "Dashboard",
  title: "Personal Ability Map",
  subtitle: "Six core assessments plus complementary profiles, composed into one explorable picture of your abilities.",
  completion: "Core Completion",
  mbtiDone: "MBTI done",
  overall: "Overall Ability",
  overallSub: "Weighted across six core assessments",
  learning: "Learning",
  saved: "Saved",
  doneShort: "Done",
  plan: "Plan",
  trialBadge: "Trial",
  trialDays: "{n} days left",
  subscribed: "Subscribed",
  radarTitle: "Ability Panorama",
  radarNote: "Missing assessments appear as 0 on the chart and update automatically once completed.",
  strengthsTitle: "Signature Strengths",
  gapsTitle: "Growth Gaps",
  noAbilityData: "Complete assessments and your strengths and growth areas will appear here.",
  mbtiTitle: "Preference Type",
  mbtiCta: "View MBTI report",
  assessmentsTitle: "Six Core Abilities",
  report: "Report",
  levelHigh: "High",
  levelMedium: "Medium",
  levelLow: "Low",
  notDone: "Not taken",
  talentTitle: "Best Role Matches",
  talentCta: "View Talent Profile",
  growthTitle: "Growth Progress",
  growthDesc: "{saved} courses saved, {inProgress} in progress, {done} completed.",
  growthCta: "Open Growth",
  shareNote: "Employer share link is active",
  shareOff: "Employer share link is off",
  privacyTitle: "Data & Privacy",
  exportData: "Export Data",
  deleteAccount: "Delete Account",
  portfolioTitle: "Portfolio Evidence",
  portfolioDesc: "Support your enterprise ability profile with verifiable projects, certificates, and outcome links.",
  portfolioCta: "Manage Portfolio",
  normsTitle: "Contribute to Platform Norms",
  normsDesc: "Allow MindQuest to use your assessment scores anonymously to improve percentile norms. Email and raw answers are never shared.",
  normsOn: "Contributing",
  normsOff: "Not contributing",
  deleteConfirm: "Delete your account and all assessment data? This cannot be undone.",
  deleteExportHint: "Export your data first. This action cannot be undone.",
  deleteTypeEmail: "Type your email to confirm deletion",
  cancel: "Cancel",
  changePassword: "Change Password",
  hide: "Hide",
  currentPasswordLabel: "Current password",
  newPasswordLabel: "New password (min 6 characters)",
  save: "Save",
  passwordChanged: "Password updated.",
  passwordError: "Password change failed. Check your current password.",
  loadError: "Unable to load profile data",
  retry: "Retry",
  resilienceTitle: "Growth & Resilience",
  resilienceCta: "View resilience report",
  resilienceCtaStart: "Take assessment",
  lifestyleTitle: "Energy & Lifestyle",
  lifestyleCta: "View energy report",
  lifestyleCtaStart: "Start assessment",
  financialTitle: "Financial Health",
  financialCta: "View financial health report",
  financialCtaStart: "Start assessment",
  decisionName: "Decision Calibration",
  decisionCta: "View decision report",
  decisionCtaStart: "Start assessment",
  sjtName: "Workplace SJT",
  criticalThinkingName: "Critical Thinking",
  nBackName: "Working Memory N-Back",
  processingSpeedName: "Processing Speed & Consistency",
  taskSwitchingName: "Task Switching",
  discName: "Work Style",
  sjtCta: "View SJT report",
  sjtCtaStart: "Start assessment",
  wellbeingName: "Stress & Wellbeing",
  wellbeingCta: "View wellbeing report",
  wellbeingCtaStart: "Start assessment",
  interpersonalName: "Interpersonal & Collaboration",
  interpersonalCta: "View interpersonal report",
  interpersonalCtaStart: "Start assessment",
  riskName: "Risk Attitude",
  riskCta: "View risk report",
  riskCtaStart: "Start assessment",
  labName: "Cognitive Lab",
  labCta: "View lab report",
  labCtaStart: "Take the tasks",
  chronotypeName: "Chronotype",
  chronotypeCta: "View chronotype report",
  chronotypeCtaStart: "Start test",
  brainName: "Brain Dominance",
  brainCta: "View brain dominance report",
  brainCtaStart: "Start test",
  learningName: "Sensory Learning",
  learningCta: "View learning style report",
  learningCtaStart: "Start test",
  funTitle: "Fun Tests",
  snapshotTitle: "Personality Snapshot",
  snapshotSub: "Personality, preferences, and fun results at a glance",
  snapshotHint: "Complete MBTI and the fun tests and this becomes your personal tag card.",
  testHubTitle: "Tests & Profiles",
  tabCore: "Core",
  tabLab: "Lab",
  tabArchive: "Profiles",
  tabFun: "Fun",
  statOverall: "Overall",
  statCore: "Core done",
  statTests: "Tests done",
  statGrowth: "Growth",
  snapshotMbti: "MBTI",
  snapshotChrono: "Chronotype",
  snapshotBrain: "Brain",
  snapshotLearn: "Learning",
  snapshotCharacter: "Signature",
  characterTitle: "Character Strengths",
  jungianName: "Jungian Functions",
  characterCta: "View strengths report",
  characterCtaStart: "Take assessment",
  snapshotNotDone: "Not taken",
  extraTitle: "Complementary Profiles",
  labTitle: "Objective Lab",
  archiveTitle: "Self Profiles",
};

const ja: typeof zh = {
  dashboard: "戻る",
  title: "個人の能力マップ",
  subtitle: "6つの基幹テストと補完プロフィールを、探索しやすい1枚の能力マップにまとめました。",
  completion: "メイン進捗",
  mbtiDone: "MBTI実施済み",
  overall: "総合能力",
  overallSub: "6つの基幹テストの加重スコア",
  learning: "学習中",
  saved: "保存済み",
  doneShort: "完了",
  plan: "プラン",
  trialBadge: "トライアル",
  trialDays: "残り{n}日",
  subscribed: "サブスク中",
  radarTitle: "能力パノラマ",
  radarNote: "未実施のテストは0として表示され、完了後に自動更新されます。",
  strengthsTitle: "代表的な強み",
  gapsTitle: "成長ギャップ",
  noAbilityData: "テストを完了すると、ここに強みと成長領域が表示されます。",
  mbtiTitle: "選好タイプ",
  mbtiCta: "MBTIレポートを見る",
  assessmentsTitle: "6つの基幹能力",
  report: "レポート",
  levelHigh: "高い",
  levelMedium: "中程度",
  levelLow: "低い",
  notDone: "未受験",
  talentTitle: "ベストマッチの職種",
  talentCta: "タレントプロフィールを見る",
  growthTitle: "成長進捗",
  growthDesc: "保存済み{saved}件・学習中{inProgress}件・完了{done}件",
  growthCta: "成長ページを開く",
  shareNote: "採用者向け共有リンクが有効",
  shareOff: "採用者向け共有リンクはオフ",
  privacyTitle: "データとプライバシー",
  exportData: "データをエクスポート",
  deleteAccount: "アカウントを削除",
  portfolioTitle: "ポートフォリオ証拠",
  portfolioDesc: "検証可能なプロジェクト・資格・成果リンクで企業向け能力プロフィールを裏付けます。",
  portfolioCta: "ポートフォリオを管理",
  normsTitle: "プラットフォーム常模に貢献",
  normsDesc: "MindQuestがあなたのテストスコアを匿名で使用してパーセンタイル常模を改善することを許可します。メールや生の回答が共有されることはありません。",
  normsOn: "貢献中",
  normsOff: "未貢献",
  deleteConfirm: "アカウントとすべてのテストデータを削除しますか？この操作は元に戻せません。",
  deleteExportHint: "先にデータをエクスポートしてください。削除後は復元できません。",
  deleteTypeEmail: "削除を確定するためメールアドレスを入力してください",
  cancel: "キャンセル",
  changePassword: "パスワード変更",
  hide: "閉じる",
  currentPasswordLabel: "現在のパスワード",
  newPasswordLabel: "新しいパスワード（6文字以上）",
  save: "保存",
  passwordChanged: "パスワードを更新しました。",
  passwordError: "パスワード変更に失敗しました。現在のパスワードを確認してください。",
  loadError: "プロフィールデータを読み込めませんでした",
  retry: "再試行",
  resilienceTitle: "成長とレジリエンス",
  resilienceCta: "レジリエンスレポートを見る",
  resilienceCtaStart: "テストを受ける",
  lifestyleTitle: "エネルギーとライフスタイル",
  lifestyleCta: "エネルギーリポートを見る",
  lifestyleCtaStart: "評価を始める",
  financialTitle: "ファイナンシャルヘルス",
  financialCta: "ファイナンシャルヘルスレポートを見る",
  financialCtaStart: "評価を始める",
  decisionName: "意思決定キャリブレーション",
  decisionCta: "意思決定レポートを見る",
  decisionCtaStart: "評価を始める",
  sjtName: "職場の状況判断",
  criticalThinkingName: "批判的思考",
  nBackName: "作業記憶 N-Back",
  processingSpeedName: "処理速度と一貫性",
  taskSwitchingName: "タスク切替",
  discName: "行動スタイル",
  sjtCta: "SJTレポートを見る",
  sjtCtaStart: "評価を始める",
  wellbeingName: "ストレスとウェルビーイング",
  wellbeingCta: "ウェルビーイングレポートを見る",
  wellbeingCtaStart: "評価を始める",
  interpersonalName: "対人とコラボレーション",
  interpersonalCta: "対人レポートを見る",
  interpersonalCtaStart: "評価を始める",
  riskName: "リスク態度",
  riskCta: "リスクレポートを見る",
  riskCtaStart: "評価を始める",
  labName: "認知ラボ",
  labCta: "ラボレポートを見る",
  labCtaStart: "タスクを受ける",
  chronotypeName: "クロノタイプ",
  chronotypeCta: "クロノタイプレポートを見る",
  chronotypeCtaStart: "テストを始める",
  brainName: "右脳・左脳",
  brainCta: "右脳・左脳レポートを見る",
  brainCtaStart: "テストを始める",
  learningName: "感覚学習スタイル",
  learningCta: "学習スタイルレポートを見る",
  learningCtaStart: "テストを始める",
  funTitle: "お楽しみテスト",
  snapshotTitle: "パーソナリティスナップショット",
  snapshotSub: "性格・選好・お楽しみ結果をひと目で",
  snapshotHint: "MBTIとお楽しみテストを完了すると、ここがあなたのタグカードになります。",
  testHubTitle: "テストとプロフィール",
  tabCore: "メイン",
  tabLab: "ラボ",
  tabArchive: "プロフィール",
  tabFun: "お楽しみ",
  statOverall: "総合能力",
  statCore: "メイン完了",
  statTests: "完了テスト",
  statGrowth: "成長進捗",
  snapshotMbti: "MBTI",
  snapshotChrono: "クロノタイプ",
  snapshotBrain: "右脳・左脳",
  snapshotLearn: "学習スタイル",
  snapshotCharacter: "主な強み",
  characterTitle: "品格の強み",
  jungianName: "ユング認知機能",
  characterCta: "強みレポートを見る",
  characterCtaStart: "テストを受ける",
  snapshotNotDone: "未受験",
  extraTitle: "補完プロフィール",
  labTitle: "客観ラボ",
  archiveTitle: "セルフプロフィール",
};

const pillarLabels: Record<string, { en: string; zh: string; ja: string }> = {
  bigFive: { en: "Big Five", zh: "大五人格", ja: "Big Five" },
  multipleIntelligence: { en: "Intelligence", zh: "多元智能", ja: "知能" },
  values: { en: "Values", zh: "价值观", ja: "価値観" },
  eq: { en: "EQ & Social", zh: "情商与社会", ja: "EQ" },
  capability: { en: "Capability", zh: "能力档案", ja: "能力" },
  cognitive: { en: "Cognition", zh: "认知能力", ja: "認知" },
};

const assessmentIcons: Record<string, React.ReactNode> = {
  bigFive: <UserRound className="w-4 h-4" />,
  multipleIntelligence: <Brain className="w-4 h-4" />,
  values: <Compass className="w-4 h-4" />,
  eq: <HeartHandshake className="w-4 h-4" />,
  capability: <Ruler className="w-4 h-4" />,
  cognitive: <Zap className="w-4 h-4" />,
};

const assessmentColors: Record<string, { bar: string; chip: string; hex: string }> = {
  bigFive: { bar: "bg-indigo-500", chip: "text-indigo-400 border-indigo-500/25 bg-indigo-500/10", hex: "#43c9bc" },
  multipleIntelligence: { bar: "bg-emerald-500", chip: "text-emerald-400 border-emerald-500/25 bg-emerald-500/10", hex: "#34d399" },
  values: { bar: "bg-pink-500", chip: "text-pink-400 border-pink-500/25 bg-pink-500/10", hex: "#f472b6" },
  eq: { bar: "bg-cyan-500", chip: "text-cyan-400 border-cyan-500/25 bg-cyan-500/10", hex: "#22d3ee" },
  capability: { bar: "bg-rose-500", chip: "text-rose-400 border-rose-500/25 bg-rose-500/10", hex: "#fb7185" },
  cognitive: { bar: "bg-amber-500", chip: "text-amber-400 border-amber-500/25 bg-amber-500/10", hex: "#fbbf24" },
};

const resOrder = ["growthMindset", "learningAgility", "resilience", "perseverance"];
const resLabelsEn: Record<string, string> = { growthMindset: "Mindset", learningAgility: "Learning", resilience: "Recovery", perseverance: "Persistence" };
const resLabelsZh: Record<string, string> = { growthMindset: "心态", learningAgility: "学习", resilience: "恢复", perseverance: "坚持" };
const lifeOrder = ["sleepScore", "activityScore", "recoveryScore", "loadScore"];
const lifeLabelsEn: Record<string, string> = { sleepScore: "Sleep", activityScore: "Activity", recoveryScore: "Recovery", loadScore: "Load" };
const lifeLabelsZh: Record<string, string> = { sleepScore: "睡眠", activityScore: "活动", recoveryScore: "恢复", loadScore: "负荷" };
const lifeLabelsJa: Record<string, string> = { sleepScore: "睡眠", activityScore: "活動", recoveryScore: "回復", loadScore: "負荷" };
const conflictStyleLabel = (key: string, zhMode: boolean, jaMode: boolean) => {
  const labels: Record<string, { en: string; zh: string; ja: string }> = {
    competing: { en: "Competing", zh: "竞争", ja: "競争" },
    collaborating: { en: "Collaborating", zh: "协作", ja: "協働" },
    compromising: { en: "Compromising", zh: "折中", ja: "妥協" },
    avoiding: { en: "Avoiding", zh: "回避", ja: "回避" },
    accommodating: { en: "Accommodating", zh: "迁就", ja: "同調" },
  };
  const item = labels[key];
  return item ? (zhMode ? item.zh : jaMode ? item.ja : item.en) : key;
};

function Skeleton() {
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" />
      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-10 w-64 mq-skeleton rounded-lg" />
          <div className="h-40 mq-skeleton rounded-2xl" />
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
            {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} className="h-32 mq-skeleton rounded-2xl" />)}
          </div>
          <div className="h-80 mq-skeleton rounded-2xl" />
        </div>
      </main>
    </div>
  );
}

function ScoreRing({ value, color, size = 96 }: { value: number | null; color: string; size?: number }) {
  const pct = Math.max(0, Math.min(100, value ?? 0));
  const ring = `conic-gradient(from 220deg, ${color} 0%, #22d3ee ${(pct * 0.36).toFixed(1)}%, #34d399 ${(pct * 0.64).toFixed(1)}%, ${color} ${pct}%, rgba(148, 163, 184, 0.12) ${pct}%)`;
  return (
    <div
      className="relative rounded-full shrink-0"
      style={{ width: size, height: size, background: ring }}
    >
      <div className="absolute rounded-full bg-navy-950 flex flex-col items-center justify-center" style={{ inset: 6 }}>
        <span className="text-3xl font-bold leading-none">{value ?? "—"}</span>
        <span className="text-[10px] text-slate-500 mt-1">/100</span>
      </div>
    </div>
  );
}

export default function ProfileOverviewPage() {
  const router = useRouter();
  const t = useI18n(zh, en, ja);
  const { lang } = useLang();
  const jaMode = lang === "ja";
  const zhMode = t === zh;
  const [data, setData] = useState<OverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [pwMsg, setPwMsg] = useState("");
  const [now] = useState(() => Date.now());
  const [normsOptIn, setNormsOptIn] = useState(false);
  const [normsBusy, setNormsBusy] = useState(false);

  useEffect(() => {
    fetch("/api/profile/overview").then((r) => (r.ok ? r.json() : Promise.reject())).then((d) => {
      setData(d);
      setLoading(false);
    }).catch(() => {
      setLoading(false);
      setError(true);
    });
  }, []);

  useEffect(() => {
    fetch("/api/user/norms").then((r) => (r.ok ? r.json() : null)).then((d) => {
      if (d) setNormsOptIn(Boolean(d.optedIn));
    }).catch(() => {});
  }, []);

  async function deleteAccount() {
    const email = data?.user.email || "";
    showConfirm({
      title: t.deleteAccount,
      message: `${t.deleteConfirm} ${t.deleteExportHint}`,
      confirmLabel: t.deleteAccount,
      cancelLabel: t.cancel,
      danger: true,
      confirmText: email,
      confirmTextLabel: t.deleteTypeEmail,
      onConfirm: async () => {
        await fetch("/api/user", { method: "DELETE" });
        router.push("/");
        router.refresh();
      },
    });
  }

  async function changePassword() {
    setPwMsg("");
    const res = await fetch("/api/user/password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    if (res.ok) {
      setPwMsg(t.passwordChanged);
      setCurrentPassword("");
      setNewPassword("");
      setShowPassword(false);
    } else {
      setPwMsg(t.passwordError);
    }
  }

  async function toggleNorms() {
    if (normsBusy) return;
    setNormsBusy(true);
    try {
      const res = await fetch("/api/user/norms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ optedIn: !normsOptIn }),
      });
      if (res.ok) {
        const d = await res.json();
        setNormsOptIn(Boolean(d.optedIn));
      }
    } finally {
      setNormsBusy(false);
    }
  }

  if (loading) return <Skeleton />;

  if (error || !data) {
    return (
      <div className="min-h-screen bg-navy-950 text-white">
        <AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} />
        <div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}>
          <div className="text-center">
            <p className="text-slate-400 mb-4">{t.loadError}</p>
            <button onClick={() => window.location.reload()} className="px-4 py-2 rounded-lg bg-indigo-500 text-white text-sm font-semibold hover:bg-indigo-400 transition-colors">{t.retry}</button>
          </div>
        </div>
      </div>
    );
  }

  const radarData = data.pillars.map((p) => ({
    dimension: jaMode ? (pillarLabels[p.key]?.ja || p.key) : zhMode ? (pillarLabels[p.key]?.zh || p.key) : (pillarLabels[p.key]?.en || p.key),
    score: p.available ? p.score : 0,
  }));
  const doneRows = data.assessments.filter((a) => a.done);
  const strengths = [...doneRows].sort((a, b) => b.score - a.score).slice(0, 3);
  const gaps = [...doneRows].sort((a, b) => a.score - b.score).slice(0, 2);
  const initials = Array.from(data.user.name.trim() || "U")[0];
  const extraDone = [Boolean(data.mbti), data.resilience.done, data.lifestyle.done].filter(Boolean).length;
  const labDone = [data.decision.done, data.sjt.done, data.cognitiveLab.done, data.criticalThinking.done, data.nBack.done, data.processingSpeed.done, data.taskSwitching.done].filter(Boolean).length;
  const archiveDone = [data.wellbeing.done, data.interpersonal.done, data.risk.done, data.disc.done, data.financial.done, data.jungian.done].filter(Boolean).length;
  const archiveCoreDone = [data.wellbeing.done, data.interpersonal.done, data.risk.done].filter(Boolean).length;
  const funDone = [data.chronotype.done, data.brainDominance.done, data.learningStyle.done].filter(Boolean).length;
  const coreDone = data.assessments.filter((a) => a.done).length;
  const trialDays = data.user.trialEndsAt && now ? Math.max(0, Math.ceil((new Date(data.user.trialEndsAt).getTime() - now) / 86400000)) : 0;
  const totalDone = coreDone + labDone + archiveDone + extraDone + funDone + (data.characterStrengths.done ? 1 : 0);
  const snapshotChips = [
    { label: t.snapshotMbti, value: data.mbti ? data.mbti.type : null, href: data.mbti ? "/report/mbti/latest" : "/assessment/mbti", icon: <Puzzle className="w-3.5 h-3.5" />, accent: "text-purple-400 bg-purple-500/10 border-purple-500/20" },
    { label: t.snapshotChrono, value: data.chronotype.done ? funTypeLabel("chronotype", data.chronotype.type, lang) : null, href: data.chronotype.done ? "/report/chronotype/latest" : "/assessment/chronotype", icon: <Sunrise className="w-3.5 h-3.5" />, accent: "text-amber-400 bg-amber-500/10 border-amber-500/20" },
    { label: t.snapshotBrain, value: data.brainDominance.done ? funTypeLabel("brain", data.brainDominance.type, lang) : null, href: data.brainDominance.done ? "/report/brain-dominance/latest" : "/assessment/brain-dominance", icon: <Brain className="w-3.5 h-3.5" />, accent: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20" },
    { label: t.snapshotLearn, value: data.learningStyle.done ? funTypeLabel("learning", data.learningStyle.type, lang) : null, href: data.learningStyle.done ? "/report/learning-style/latest" : "/assessment/learning-style", icon: <GraduationCap className="w-3.5 h-3.5" />, accent: "text-teal-400 bg-teal-500/10 border-teal-500/20" },
    { label: t.snapshotCharacter, value: data.characterStrengths.done ? (zhMode ? data.characterStrengths.top[0]?.labelZh : jaMode ? data.characterStrengths.top[0]?.labelJa : data.characterStrengths.top[0]?.labelEn) : null, href: data.characterStrengths.done ? "/report/character-strengths/latest" : "/assessment/character-strengths", icon: <Sparkles className="w-3.5 h-3.5" />, accent: "text-amber-400 bg-amber-500/10 border-amber-500/20" },
  ];
  const labCards = [
    { name: t.decisionName, done: data.decision.done, metric: data.decision.done ? `${Math.round(data.decision.decisionIndex)}/100` : "", href: data.decision.done ? "/report/decision/latest" : "/assessment/decision", cta: data.decision.done ? t.decisionCta : t.decisionCtaStart, accent: "border-violet-500/20 bg-violet-500/5" },
    { name: t.sjtName, done: data.sjt.done, metric: data.sjt.done ? `${Math.round(data.sjt.overallScore)}%` : "", href: data.sjt.done ? "/report/sjt/latest" : "/assessment/sjt", cta: data.sjt.done ? t.sjtCta : t.sjtCtaStart, accent: "border-amber-500/20 bg-amber-500/5" },
    { name: t.labName, done: data.cognitiveLab.done, metric: data.cognitiveLab.done ? `${Math.round(data.cognitiveLab.overallScore)}/100` : "", href: data.cognitiveLab.done ? "/report/cognitive-lab/latest" : "/assessment/cognitive-lab", cta: data.cognitiveLab.done ? t.labCta : t.labCtaStart, accent: "border-cyan-500/20 bg-cyan-500/5" },
    { name: t.nBackName, done: data.nBack.done, metric: data.nBack.done ? `${Math.round(data.nBack.score)}/100` : "", href: data.nBack.done ? "/report/n-back/latest" : "/assessment/n-back", cta: data.nBack.done ? t.labCta : t.labCtaStart, accent: "border-cyan-500/20 bg-cyan-500/5" },
    { name: t.processingSpeedName, done: data.processingSpeed.done, metric: data.processingSpeed.done ? `${Math.round(data.processingSpeed.score)}/100` : "", href: data.processingSpeed.done ? "/report/processing-speed/latest" : "/assessment/processing-speed", cta: data.processingSpeed.done ? t.labCta : t.labCtaStart, accent: "border-teal-500/20 bg-teal-500/5" },
    { name: t.taskSwitchingName, done: data.taskSwitching.done, metric: data.taskSwitching.done ? `${Math.round(data.taskSwitching.score)}/100` : "", href: data.taskSwitching.done ? "/report/task-switching/latest" : "/assessment/task-switching", cta: data.taskSwitching.done ? t.labCta : t.labCtaStart, accent: "border-violet-500/20 bg-violet-500/5" },
  ];
  const archiveCards = [
    { name: t.mbtiTitle, done: Boolean(data.mbti), metric: data.mbti?.type || "", href: data.mbti ? "/report/mbti/latest" : "/assessment/mbti", cta: data.mbti ? t.mbtiCta : t.notDone, accent: "border-purple-500/20 bg-purple-500/5" },
    { name: t.resilienceTitle, done: data.resilience.done, metric: data.resilience.done ? `${Math.round((data.resilience.growthMindset || 3) * 20)}%` : "", href: data.resilience.done ? "/report/resilience/latest" : "/assessment/resilience", cta: data.resilience.done ? t.resilienceCta : t.resilienceCtaStart, accent: "border-emerald-500/20 bg-emerald-500/5" },
    { name: t.lifestyleTitle, done: data.lifestyle.done, metric: data.lifestyle.done ? `${Math.round(data.lifestyle.energyIndex)}/100` : "", href: data.lifestyle.done ? "/report/lifestyle/latest" : "/assessment/lifestyle", cta: data.lifestyle.done ? t.lifestyleCta : t.lifestyleCtaStart, accent: "border-sky-500/20 bg-sky-500/5" },
    { name: t.financialTitle, done: data.financial.done, metric: data.financial.done ? `${Math.round(data.financial.financialHealthIndex)}/100` : "", href: data.financial.done ? "/report/financial/latest" : "/assessment/financial", cta: data.financial.done ? t.financialCta : t.financialCtaStart, accent: "border-emerald-500/20 bg-emerald-500/5" },
    { name: t.wellbeingName, done: data.wellbeing.done, metric: data.wellbeing.done ? `${Math.round(data.wellbeing.wellbeingIndex)}/100` : "", href: data.wellbeing.done ? "/report/wellbeing/latest" : "/assessment/wellbeing", cta: data.wellbeing.done ? t.wellbeingCta : t.wellbeingCtaStart, accent: "border-rose-500/20 bg-rose-500/5" },
    { name: t.interpersonalName, done: data.interpersonal.done, metric: data.interpersonal.done ? conflictStyleLabel(data.interpersonal.dominantStyle, zhMode, jaMode) : "", href: data.interpersonal.done ? "/report/interpersonal/latest" : "/assessment/interpersonal", cta: data.interpersonal.done ? t.interpersonalCta : t.interpersonalCtaStart, accent: "border-teal-500/20 bg-teal-500/5" },
    { name: t.riskName, done: data.risk.done, metric: data.risk.done ? `${Math.round(data.risk.overallScore)}/100` : "", href: data.risk.done ? "/report/risk/latest" : "/assessment/risk", cta: data.risk.done ? t.riskCta : t.riskCtaStart, accent: "border-orange-500/20 bg-orange-500/5" },
    { name: t.discName, done: data.disc.done, metric: data.disc.done ? data.disc.dominant : "", href: data.disc.done ? "/report/disc/latest" : "/assessment/disc", cta: data.disc.done ? t.labCta : t.labCtaStart, accent: "border-rose-500/20 bg-rose-500/5" },
    { name: t.characterTitle, done: data.characterStrengths.done, metric: data.characterStrengths.done ? (zhMode ? data.characterStrengths.top[0]?.labelZh : jaMode ? data.characterStrengths.top[0]?.labelJa : data.characterStrengths.top[0]?.labelEn) || "" : "", href: data.characterStrengths.done ? "/report/character-strengths/latest" : "/assessment/character-strengths", cta: data.characterStrengths.done ? t.characterCta : t.characterCtaStart, accent: "border-amber-500/20 bg-amber-500/5" },
    { name: t.jungianName, done: data.jungian.done, metric: data.jungian.done ? data.jungian.dominant : "", href: data.jungian.done ? "/report/jungian/latest" : "/assessment/jungian", cta: data.jungian.done ? t.characterCta : t.characterCtaStart, accent: "border-violet-500/20 bg-violet-500/5" },
  ];
  const funCards = [
    { name: t.chronotypeName, done: data.chronotype.done, metric: data.chronotype.done ? funTypeLabel("chronotype", data.chronotype.type, lang) : "", href: data.chronotype.done ? "/report/chronotype/latest" : "/assessment/chronotype", cta: data.chronotype.done ? t.chronotypeCta : t.chronotypeCtaStart, accent: "border-amber-500/20 bg-amber-500/5" },
    { name: t.brainName, done: data.brainDominance.done, metric: data.brainDominance.done ? funTypeLabel("brain", data.brainDominance.type, lang) : "", href: data.brainDominance.done ? "/report/brain-dominance/latest" : "/assessment/brain-dominance", cta: data.brainDominance.done ? t.brainCta : t.brainCtaStart, accent: "border-purple-500/20 bg-purple-500/5" },
    { name: t.learningName, done: data.learningStyle.done, metric: data.learningStyle.done ? funTypeLabel("learning", data.learningStyle.type, lang) : "", href: data.learningStyle.done ? "/report/learning-style/latest" : "/assessment/learning-style", cta: data.learningStyle.done ? t.learningCta : t.learningCtaStart, accent: "border-teal-500/20 bg-teal-500/5" },
  ];

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
        <section className="relative overflow-hidden rounded-2xl mq-surface mq-surface-rich mq-accent-glow p-6 md:p-8 mb-8">
          <div className="pointer-events-none absolute inset-0 mq-hero-wash" />
          <div className="relative flex flex-wrap sm:flex-nowrap items-start gap-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-emerald-400 flex items-center justify-center text-xl font-bold text-white shrink-0">
              {initials}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h1 className="text-2xl font-semibold tracking-tight break-words">{t.title}</h1>
                {data.user.plan === "pro" && <span className="mq-badge bg-pink-500/15 text-pink-400 border-pink-500/25">PRO</span>}
                {data.user.stripeStatus && ["active", "trialing", "past_due"].includes(data.user.stripeStatus) && <span className="mq-badge bg-cyan-500/15 text-cyan-400 border-cyan-500/25">{t.subscribed}</span>}
              </div>
              <p className="text-sm text-slate-400 break-words">{t.subtitle}</p>
              <div className="flex flex-wrap gap-2 mt-3">
                <span className="mq-badge">{t.completion} {data.completion.sixDone}/6</span>
                {data.user.isTrial && <span className="inline-flex items-center gap-1.5 text-[10px] px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">{t.trialBadge} · {t.trialDays.replace("{n}", String(trialDays))}</span>}
                <span className="mq-badge"><Crown className={"w-3 h-3 " + (data.user.plan === "pro" ? "text-pink-400" : "text-slate-500")} />{data.user.plan === "pro" ? "Pro" : "Free"}</span>
                {data.shareActive && <span className="mq-badge bg-emerald-500/10 border-emerald-500/20 text-emerald-400">{t.shareNote}</span>}
              </div>
            </div>
            <div className="ml-auto flex items-center gap-4 shrink-0">
              <ScoreRing value={data.overallScore} color="#43c9bc" />
              <div className="hidden sm:block w-[180px] shrink-0">
                <p className="text-xs text-slate-400 whitespace-nowrap">{t.overall}</p>
                <p className="text-[10px] text-slate-500 mt-1 leading-snug break-words">{t.overallSub}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
          <div className="lg:col-span-2 mq-surface rounded-2xl p-6">
            <div className="mq-section-head">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400/80 shrink-0" />
              <Activity className="w-4 h-4 text-indigo-400" />
              <h2 className="text-sm font-semibold">{t.radarTitle}</h2>
              <span className="mq-eyebrow">{t.completion} {data.completion.sixDone}/6</span>
            </div>
            <ResponsiveContainer width="100%" height={320}>
              <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="72%" margin={{ top: 40, right: 40, bottom: 40, left: 40 }}>
                <PolarGrid stroke="#24252a" />
                <PolarAngleAxis dataKey="dimension" tick={{ fill: "#9b9ca1", fontSize: 11 }} />
                <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="score" dataKey="score" stroke="#43c9bc" fill="#43c9bc" fillOpacity={0.28} />
              </RadarChart>
            </ResponsiveContainer>
            <p className="text-[11px] text-slate-500 mt-3">{t.radarNote}</p>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 to-transparent p-5">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                <h2 className="text-sm font-semibold">{t.strengthsTitle}</h2>
              </div>
              {strengths.length > 0 ? (
                <div className="space-y-2.5">
                  {strengths.map((a) => {
                    const color = assessmentColors[a.key] || assessmentColors.bigFive;
                    return (
                      <Link key={a.key} href={a.href} className="flex items-center gap-3 group">
                        <span className={"w-8 h-8 rounded-lg flex items-center justify-center shrink-0 " + color.chip}>{assessmentIcons[a.key]}</span>
                        <span className="flex-1 min-w-0 text-xs font-medium truncate group-hover:text-emerald-300 transition-colors">{zhMode ? a.labelZh : a.labelEn}</span>
                        <span className="text-xs font-mono text-emerald-400">{Math.round(a.score)}%</span>
                      </Link>
                    );
                  })}
                </div>
              ) : <p className="text-xs text-slate-500">{t.noAbilityData}</p>}
            </div>
            <div className="rounded-2xl border border-amber-500/20 bg-gradient-to-br from-amber-500/10 to-transparent p-5">
              <div className="flex items-center gap-2 mb-3">
                <TrendingDown className="w-4 h-4 text-amber-400" />
                <h2 className="text-sm font-semibold">{t.gapsTitle}</h2>
              </div>
              {gaps.length > 0 ? (
                <div className="space-y-2.5">
                  {gaps.map((a) => {
                    const color = assessmentColors[a.key] || assessmentColors.bigFive;
                    return (
                      <Link key={a.key} href={a.href} className="flex items-center gap-3 group">
                        <span className={"w-8 h-8 rounded-lg flex items-center justify-center shrink-0 " + color.chip}>{assessmentIcons[a.key]}</span>
                        <span className="flex-1 min-w-0 text-xs font-medium truncate group-hover:text-amber-300 transition-colors">{zhMode ? a.labelZh : a.labelEn}</span>
                        <span className="text-xs font-mono text-amber-400">{Math.round(a.score)}%</span>
                      </Link>
                    );
                  })}
                </div>
              ) : <p className="text-xs text-slate-500">{t.noAbilityData}</p>}
            </div>
          </div>
        </section>

        <section className="mb-8">
          <div className="mq-section-head">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400/80 shrink-0" />
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <h2 className="text-sm font-semibold">{t.snapshotTitle}</h2>
            <span className="mq-eyebrow">{t.snapshotSub}</span>
          </div>
          <div className="mq-surface rounded-2xl p-5">
            <div className="flex flex-wrap gap-2">
              {snapshotChips.map((chip) => (
                <Link key={chip.label} href={chip.href} className={"mq-chip " + chip.accent + (chip.value ? "" : " opacity-70")}>
                  {chip.icon}
                  <span>{chip.label}</span>
                  <span className={chip.value ? "text-slate-100" : "text-slate-500"}>{chip.value || t.snapshotNotDone}</span>
                </Link>
              ))}
            </div>
            <p className="text-[11px] text-slate-500 mt-4">{t.snapshotHint}</p>
          </div>
        </section>

        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8 mq-stagger">
          {[
            { label: t.statOverall, value: data.overallScore != null ? `${Math.round(data.overallScore)}/100` : "—", icon: <Target className="w-4 h-4" />, accent: "text-indigo-400 bg-indigo-500/10" },
            { label: t.statCore, value: `${coreDone}/6`, icon: <Compass className="w-4 h-4" />, accent: "text-cyan-400 bg-cyan-500/10" },
            { label: t.statTests, value: `${totalDone}/18`, icon: <Activity className="w-4 h-4" />, accent: "text-emerald-400 bg-emerald-500/10" },
            { label: t.statGrowth, value: `${data.growth.saved}/${data.growth.inProgress}/${data.growth.done}`, icon: <TrendingUp className="w-4 h-4" />, accent: "text-amber-400 bg-amber-500/10" },
          ].map((stat) => (
            <div key={stat.label} className="mq-surface rounded-xl p-4">
              <div className={"w-8 h-8 rounded-lg flex items-center justify-center mb-3 " + stat.accent}>{stat.icon}</div>
              <p className="text-[10px] text-slate-500 mb-1">{stat.label}</p>
              <p className="text-lg font-semibold text-slate-100 break-words">{stat.value}</p>
            </div>
          ))}
        </section>

        <section className="mb-8">
          <div className="mq-section-head">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400/80 shrink-0" />
            <Compass className="w-4 h-4 text-indigo-400" />
            <h2 className="text-sm font-semibold">{t.testHubTitle}</h2>
            <span className="mq-eyebrow">{totalDone}/18</span>
          </div>
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <p className="mq-eyebrow">{t.tabCore}</p>
                <span className="text-[10px] text-slate-600 ml-auto">{coreDone}/6</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                {data.assessments.map((a) => {
                  const color = assessmentColors[a.key] || assessmentColors.bigFive;
                  return (
                    <Link key={a.key} href={a.href} className="mq-surface mq-surface-hover rounded-2xl p-4">
                      <div className={"w-9 h-9 rounded-xl flex items-center justify-center mb-3 " + color.chip}>{assessmentIcons[a.key] || <Activity className="w-4 h-4" />}</div>
                      <p className="text-xs font-semibold mb-0.5">{zhMode ? a.labelZh : a.labelEn}</p>
                      <div className="h-1.5 bg-navy-850/50 rounded-full overflow-hidden mb-2">
                        <div className={"h-full rounded-full " + color.bar} style={{ width: (a.done ? a.score : 0) + "%" }} />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className={"text-[10px] font-mono " + (a.done ? "text-slate-200" : "text-slate-600")}>{a.done ? Math.round(a.score) + "%" : t.notDone}</span>
                        {a.done && a.trend !== null && (
                          <span className={"text-[10px] font-mono " + (a.trend >= 0 ? "text-emerald-400" : "text-red-400")}>{a.trend >= 0 ? "+" : ""}{a.trend}</span>
                        )}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-3">
                <p className="mq-eyebrow">{t.tabLab}</p>
                <span className="text-[10px] text-slate-600 ml-auto">{labDone}/6</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {labCards.map((card) => (
                  <Link key={card.name} href={card.href} className={"mq-surface mq-surface-hover rounded-xl p-4 " + (card.done ? card.accent : "border-dashed")}>
                    <p className={"text-xs font-medium leading-snug break-words mb-2 " + (card.done ? "text-slate-200" : "text-slate-500")}>{card.name}</p>
                    <p className={"text-lg font-bold mb-1 " + (card.done ? "text-slate-100" : "text-slate-600")}>{card.done ? card.metric : t.notDone}</p>
                    <span className="inline-flex items-center gap-1 text-[10px] text-slate-400">{card.cta}<ArrowRight className="w-3 h-3" /></span>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-3">
                <p className="mq-eyebrow">{t.tabArchive}</p>
                <span className="text-[10px] text-slate-600 ml-auto">{extraDone + archiveDone}/8</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {archiveCards.map((card) => (
                  <Link key={card.name} href={card.href} className={"mq-surface mq-surface-hover rounded-xl p-4 " + (card.done ? card.accent : "border-dashed")}>
                    <p className={"text-xs font-medium leading-snug break-words mb-2 " + (card.done ? "text-slate-200" : "text-slate-500")}>{card.name}</p>
                    <p className={"text-lg font-bold mb-1 break-words " + (card.done ? "text-slate-100" : "text-slate-600")}>{card.done ? card.metric : t.notDone}</p>
                    <span className="inline-flex items-center gap-1 text-[10px] text-slate-400">{card.cta}<ArrowRight className="w-3 h-3" /></span>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-3">
                <p className="mq-eyebrow">{t.tabFun}</p>
                <span className="text-[10px] text-slate-600 ml-auto">{funDone}/3</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {funCards.map((card) => (
                  <Link key={card.name} href={card.href} className={"mq-surface mq-surface-hover rounded-xl p-4 " + (card.done ? card.accent : "border-dashed")}>
                    <p className={"text-xs font-medium leading-snug break-words mb-2 " + (card.done ? "text-slate-200" : "text-slate-500")}>{card.name}</p>
                    <p className={"text-sm font-semibold mb-1 break-words " + (card.done ? "text-slate-100" : "text-slate-600")}>{card.done ? card.metric : t.notDone}</p>
                    <span className="inline-flex items-center gap-1 text-[10px] text-slate-400">{card.cta}<ArrowRight className="w-3 h-3" /></span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="hidden mb-8">
          <div className="mq-section-head">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400/80 shrink-0" />
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <h2 className="text-sm font-semibold">{t.assessmentsTitle}</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {data.assessments.map((a) => {
              const color = assessmentColors[a.key] || assessmentColors.bigFive;
              return (
                <Link key={a.key} href={a.href} className="group rounded-2xl border border-navy-800/50 bg-navy-900/70 p-4 hover:border-navy-700/70 hover:-translate-y-0.5 transition-all">
                  <div className={"w-9 h-9 rounded-xl flex items-center justify-center mb-3 " + color.chip}>{assessmentIcons[a.key] || <Activity className="w-4 h-4" />}</div>
                  <p className="text-xs font-semibold mb-0.5">{zhMode ? a.labelZh : a.labelEn}</p>
                  <div className="h-1.5 bg-navy-850/50 rounded-full overflow-hidden mb-2">
                    <div className={"h-full rounded-full " + color.bar} style={{ width: (a.done ? a.score : 0) + "%" }} />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className={"text-[10px] font-mono " + (a.done ? "text-slate-200" : "text-slate-600")}>{a.done ? Math.round(a.score) + "%" : t.notDone}</span>
                    {a.done && a.trend !== null && (
                      <span className={"text-[10px] font-mono " + (a.trend >= 0 ? "text-emerald-400" : "text-red-400")}>{a.trend >= 0 ? "+" : ""}{a.trend}</span>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="hidden mb-8">
          <div className="mq-section-head">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400/80 shrink-0" />
            <Puzzle className="w-4 h-4 text-purple-400" />
            <h2 className="text-sm font-semibold">{t.extraTitle}</h2>
            <span className="mq-eyebrow">{extraDone}/3</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {data.mbti ? (
              <Link href="/report/mbti/latest" className="mq-surface mq-surface-hover rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Puzzle className="w-4 h-4 text-purple-400" />
                  <h3 className="text-sm font-semibold">{t.mbtiTitle}</h3>
                </div>
                <p className="text-3xl font-bold text-purple-400 mb-2">{data.mbti.type}</p>
                <span className="inline-flex items-center gap-1 text-xs text-purple-400">{t.mbtiCta}<ArrowRight className="w-3 h-3" /></span>
              </Link>
            ) : (
              <Link href="/assessment/mbti" className="mq-surface mq-surface-hover rounded-2xl p-5 border-dashed">
                <div className="flex items-center gap-2 mb-4">
                  <Puzzle className="w-4 h-4 text-slate-500" />
                  <h3 className="text-sm font-semibold text-slate-400">{t.mbtiTitle}</h3>
                </div>
                <p className="text-xs text-slate-500 mb-4">{t.notDone}</p>
                <span className="inline-flex items-center gap-1 text-xs text-purple-400">{t.notDone}<ArrowRight className="w-3 h-3" /></span>
              </Link>
            )}

            <Link href={data.resilience.done ? "/report/resilience/latest" : "/assessment/resilience"} className={"mq-surface mq-surface-hover rounded-2xl p-5 " + (data.resilience.done ? "" : "border-dashed")}>
              <div className="flex items-center gap-2 mb-4">
                <Sprout className={"w-4 h-4 " + (data.resilience.done ? "text-emerald-400" : "text-slate-500")} />
                <h3 className="text-sm font-semibold">{t.resilienceTitle}</h3>
              </div>
              {data.resilience.done ? (
                <>
                  <div className="space-y-2 mb-4">
                    {resOrder.map((key) => {
                      const pct = Math.round(((data.resilience as unknown as Record<string, number>)[key] || 3) * 20);
                      return (
                        <div key={key} className="flex items-center gap-2">
                          <span className="text-[10px] text-slate-500 w-14 shrink-0">{zhMode ? resLabelsZh[key] : resLabelsEn[key]}</span>
                          <div className="flex-1 h-1.5 bg-navy-850/50 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500 rounded-full" style={{ width: pct + "%" }} />
                          </div>
                          <span className="text-[10px] font-mono text-slate-500 w-7 text-right">{pct}%</span>
                        </div>
                      );
                    })}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs text-emerald-400">{t.resilienceCta}<ArrowRight className="w-3 h-3" /></span>
                </>
              ) : (
                <p className="text-xs text-slate-500">{t.notDone}</p>
              )}
            </Link>

            <Link href={data.lifestyle.done ? "/report/lifestyle/latest" : "/assessment/lifestyle"} className={"mq-surface mq-surface-hover rounded-2xl p-5 " + (data.lifestyle.done ? "" : "border-dashed")}>
              <div className="flex items-center gap-2 mb-4">
                <Gauge className={"w-4 h-4 " + (data.lifestyle.done ? "text-sky-400" : "text-slate-500")} />
                <h3 className="text-sm font-semibold">{t.lifestyleTitle}</h3>
                {data.lifestyle.done && <span className="ml-auto text-xs font-mono text-sky-400">{Math.round(data.lifestyle.energyIndex)}</span>}
              </div>
              {data.lifestyle.done ? (
                <>
                  <div className="space-y-2 mb-4">
                    {lifeOrder.map((key) => {
                      const pct = Math.round((data.lifestyle as unknown as Record<string, number>)[key] || 0);
                      return (
                        <div key={key} className="flex items-center gap-2">
                          <span className="text-[10px] text-slate-500 w-14 shrink-0">{zhMode ? lifeLabelsZh[key] : jaMode ? lifeLabelsJa[key] : lifeLabelsEn[key]}</span>
                          <div className="flex-1 h-1.5 bg-navy-850/50 rounded-full overflow-hidden">
                            <div className="h-full bg-sky-500 rounded-full" style={{ width: pct + "%" }} />
                          </div>
                          <span className="text-[10px] font-mono text-slate-500 w-7 text-right">{pct}</span>
                        </div>
                      );
                    })}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs text-sky-400">{t.lifestyleCta}<ArrowRight className="w-3 h-3" /></span>
                </>
              ) : (
                <p className="text-xs text-slate-500">{t.notDone}</p>
              )}
            </Link>
          </div>

          <div className="mt-6 space-y-5">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400/80 shrink-0" />
                <p className="text-[10px] text-slate-500 uppercase tracking-wider">{t.labTitle}</p>
                <span className="text-[10px] text-slate-600 ml-auto">{labDone}/6</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { name: t.decisionName, done: data.decision.done, metric: data.decision.done ? `${Math.round(data.decision.decisionIndex)}/100` : "", href: data.decision.done ? "/report/decision/latest" : "/assessment/decision", cta: data.decision.done ? t.decisionCta : t.decisionCtaStart, accent: "border-violet-500/20 bg-violet-500/5" },
                  { name: t.sjtName, done: data.sjt.done, metric: data.sjt.done ? `${Math.round(data.sjt.overallScore)}%` : "", href: data.sjt.done ? "/report/sjt/latest" : "/assessment/sjt", cta: data.sjt.done ? t.sjtCta : t.sjtCtaStart, accent: "border-amber-500/20 bg-amber-500/5" },
                  { name: t.labName, done: data.cognitiveLab.done, metric: data.cognitiveLab.done ? `${Math.round(data.cognitiveLab.overallScore)}/100` : "", href: data.cognitiveLab.done ? "/report/cognitive-lab/latest" : "/assessment/cognitive-lab", cta: data.cognitiveLab.done ? t.labCta : t.labCtaStart, accent: "border-cyan-500/20 bg-cyan-500/5" },
                  { name: t.nBackName, done: data.nBack.done, metric: data.nBack.done ? `${Math.round(data.nBack.score)}/100` : "", href: data.nBack.done ? "/report/n-back/latest" : "/assessment/n-back", cta: data.nBack.done ? t.labCta : t.labCtaStart, accent: "border-cyan-500/20 bg-cyan-500/5" },
                  { name: t.processingSpeedName, done: data.processingSpeed.done, metric: data.processingSpeed.done ? `${Math.round(data.processingSpeed.score)}/100` : "", href: data.processingSpeed.done ? "/report/processing-speed/latest" : "/assessment/processing-speed", cta: data.processingSpeed.done ? t.labCta : t.labCtaStart, accent: "border-teal-500/20 bg-teal-500/5" },
                  { name: t.taskSwitchingName, done: data.taskSwitching.done, metric: data.taskSwitching.done ? `${Math.round(data.taskSwitching.score)}/100` : "", href: data.taskSwitching.done ? "/report/task-switching/latest" : "/assessment/task-switching", cta: data.taskSwitching.done ? t.labCta : t.labCtaStart, accent: "border-violet-500/20 bg-violet-500/5" },
                  { name: t.criticalThinkingName, done: data.criticalThinking.done, metric: data.criticalThinking.done ? `${Math.round(data.criticalThinking.overallScore)}/100` : "", href: data.criticalThinking.done ? "/report/critical-thinking/latest" : "/assessment/critical-thinking", cta: data.criticalThinking.done ? t.labCta : t.labCtaStart, accent: "border-indigo-500/20 bg-indigo-500/5" },
                ].map((card) => (
                  <Link key={card.name} href={card.href} className={"mq-surface mq-surface-hover rounded-xl p-4 " + (card.done ? card.accent : "border-dashed")}>
                    <p className={"text-xs font-medium leading-snug break-words mb-2 " + (card.done ? "text-slate-200" : "text-slate-500")}>{card.name}</p>
                    <p className={"text-lg font-bold mb-1 " + (card.done ? "text-slate-100" : "text-slate-600")}>{card.done ? card.metric : t.notDone}</p>
                    <span className="inline-flex items-center gap-1 text-[10px] text-slate-400">{card.cta}<ArrowRight className="w-3 h-3" /></span>
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400/80 shrink-0" />
                <p className="text-[10px] text-slate-500 uppercase tracking-wider">{t.archiveTitle}</p>
                <span className="text-[10px] text-slate-600 ml-auto">{archiveCoreDone}/3</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { name: t.wellbeingName, done: data.wellbeing.done, metric: data.wellbeing.done ? `${Math.round(data.wellbeing.wellbeingIndex)}/100` : "", href: data.wellbeing.done ? "/report/wellbeing/latest" : "/assessment/wellbeing", cta: data.wellbeing.done ? t.wellbeingCta : t.wellbeingCtaStart, accent: "border-rose-500/20 bg-rose-500/5" },
                  { name: t.interpersonalName, done: data.interpersonal.done, metric: data.interpersonal.done ? conflictStyleLabel(data.interpersonal.dominantStyle, zhMode, jaMode) : "", href: data.interpersonal.done ? "/report/interpersonal/latest" : "/assessment/interpersonal", cta: data.interpersonal.done ? t.interpersonalCta : t.interpersonalCtaStart, accent: "border-teal-500/20 bg-teal-500/5" },
                  { name: t.riskName, done: data.risk.done, metric: data.risk.done ? `${Math.round(data.risk.overallScore)}/100` : "", href: data.risk.done ? "/report/risk/latest" : "/assessment/risk", cta: data.risk.done ? t.riskCta : t.riskCtaStart, accent: "border-orange-500/20 bg-orange-500/5" },
                ].map((card) => (
                  <Link key={card.name} href={card.href} className={"mq-surface mq-surface-hover rounded-xl p-4 " + (card.done ? card.accent : "border-dashed")}>
                    <p className={"text-xs font-medium leading-snug break-words mb-2 " + (card.done ? "text-slate-200" : "text-slate-500")}>{card.name}</p>
                    <p className={"text-lg font-bold mb-1 " + (card.done ? "text-slate-100" : "text-slate-600")}>{card.done ? card.metric : t.notDone}</p>
                    <span className="inline-flex items-center gap-1 text-[10px] text-slate-400">{card.cta}<ArrowRight className="w-3 h-3" /></span>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400/80 shrink-0" />
                <p className="text-[10px] text-slate-500 uppercase tracking-wider">{t.funTitle}</p>
                <span className="text-[10px] text-slate-600 ml-auto">{funDone}/3</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { name: t.chronotypeName, done: data.chronotype.done, metric: data.chronotype.done ? data.chronotype.type : "", href: data.chronotype.done ? "/report/chronotype/latest" : "/assessment/chronotype", cta: data.chronotype.done ? t.chronotypeCta : t.chronotypeCtaStart, accent: "border-amber-500/20 bg-amber-500/5" },
                  { name: t.brainName, done: data.brainDominance.done, metric: data.brainDominance.done ? data.brainDominance.type : "", href: data.brainDominance.done ? "/report/brain-dominance/latest" : "/assessment/brain-dominance", cta: data.brainDominance.done ? t.brainCta : t.brainCtaStart, accent: "border-purple-500/20 bg-purple-500/5" },
                  { name: t.learningName, done: data.learningStyle.done, metric: data.learningStyle.done ? data.learningStyle.type : "", href: data.learningStyle.done ? "/report/learning-style/latest" : "/assessment/learning-style", cta: data.learningStyle.done ? t.learningCta : t.learningCtaStart, accent: "border-teal-500/20 bg-teal-500/5" },
                ].map((card) => (
                  <Link key={card.name} href={card.href} className={"mq-surface mq-surface-hover rounded-xl p-4 " + (card.done ? card.accent : "border-dashed")}>
                    <p className={"text-xs font-medium leading-snug break-words mb-2 " + (card.done ? "text-slate-200" : "text-slate-500")}>{card.name}</p>
                    <p className={"text-sm font-semibold mb-1 break-words " + (card.done ? "text-slate-100" : "text-slate-600")}>{card.done ? card.metric : t.notDone}</p>
                    <span className="inline-flex items-center gap-1 text-[10px] text-slate-400">{card.cta}<ArrowRight className="w-3 h-3" /></span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="rounded-2xl border border-emerald-500/20 bg-navy-900/70 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Briefcase className="w-4 h-4 text-emerald-400" />
              <h2 className="text-sm font-semibold">{t.talentTitle}</h2>
            </div>
            <div className="space-y-3">
              {data.talent.length > 0 ? data.talent.map((r, i) => (
                <Link key={r.key} href={`/report/talent/${r.key}`} className="flex items-center gap-3 group">
                  <span className="w-5 text-xs text-slate-500 font-medium text-right shrink-0">{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-xs font-medium group-hover:text-emerald-300 transition-colors">{zhMode ? r.nameZh : r.nameEn}</p>
                      <span className="text-xs font-semibold text-emerald-400">{r.fitScore}%</span>
                    </div>
                    <div className="h-1.5 bg-navy-850/50 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 rounded-full" style={{ width: r.fitScore + "%" }} />
                    </div>
                  </div>
                </Link>
              )) : <p className="text-xs text-slate-500">{t.notDone}</p>}
            </div>
            <Link href="/report/talent" className="mt-4 inline-flex items-center gap-1 text-xs text-emerald-400">{t.talentCta}<ArrowRight className="w-3 h-3" /></Link>
          </div>

          <div className="rounded-2xl border border-cyan-500/20 bg-navy-900/70 p-6">
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="w-4 h-4 text-cyan-400" />
              <h2 className="text-sm font-semibold">{t.growthTitle}</h2>
            </div>
            <div className="grid grid-cols-3 gap-3 mb-5">
              {[
                { label: t.saved, value: data.growth.saved, color: "text-slate-300" },
                { label: t.learning, value: data.growth.inProgress, color: "text-amber-400" },
                { label: t.doneShort, value: data.growth.done, color: "text-emerald-400" },
              ].map((s) => (
                <div key={s.label} className="rounded-xl bg-navy-950 border border-navy-800/50 p-3 text-center">
                  <p className={"text-xl font-bold " + s.color}>{s.value}</p>
                  <p className="text-[10px] text-slate-500 mt-1">{s.label}</p>
                </div>
              ))}
            </div>
            <Link href="/growth" className="inline-flex items-center gap-1 text-xs text-cyan-400">{t.growthCta}<ArrowRight className="w-3 h-3" /></Link>
          </div>
        </section>

        <ScoreShareCard
          name={data.user.name}
          overallScore={data.overallScore}
          mbti={data.mbti?.type ?? null}
          completed={data.completion.sixDone}
          assessments={data.assessments}
        />

        <section className="mt-4 p-5 rounded-2xl border border-emerald-500/20 bg-navy-900/50 no-print">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center"><FolderKanban className="w-4 h-4" /></div>
              <div>
                <h2 className="text-sm font-semibold">{t.portfolioTitle}</h2>
                <p className="text-xs text-slate-500 mt-0.5">{t.portfolioDesc}</p>
              </div>
            </div>
            <Link href="/portfolio" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-500 text-white text-xs font-semibold hover:bg-emerald-400 transition-colors">{t.portfolioCta}<ArrowRight className="w-3.5 h-3.5" /></Link>
          </div>
        </section>

        <section className="mt-4 p-5 rounded-2xl border border-violet-500/20 bg-navy-900/50 no-print">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-violet-500/10 text-violet-400 flex items-center justify-center"><ShieldCheck className="w-4 h-4" /></div>
              <div>
                <h2 className="text-sm font-semibold">{t.normsTitle}</h2>
                <p className="text-xs text-slate-500 mt-0.5">{t.normsDesc}</p>
              </div>
            </div>
            <button onClick={toggleNorms} disabled={normsBusy} className={"inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors disabled:opacity-50 " + (normsOptIn ? "bg-violet-500 text-white hover:bg-violet-400" : "border border-violet-500/30 text-violet-400 hover:bg-violet-500/10")}>
              {normsOptIn ? t.normsOn : t.normsOff}
            </button>
          </div>
        </section>

        <section className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl border border-navy-800/50 bg-navy-900/50 no-print">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-slate-500/10 text-slate-400 flex items-center justify-center"><Trash2 className="w-4 h-4" /></div>
            <div>
              <h2 className="text-sm font-semibold">{t.privacyTitle}</h2>
              <p className="text-xs text-slate-500 mt-0.5">{t.exportData} / {t.deleteAccount}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <a href="/api/user/export" download className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-500 text-white text-xs font-semibold hover:bg-indigo-400 transition-colors"><Download className="w-3.5 h-3.5" />{t.exportData}</a>
            <button onClick={deleteAccount} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-red-500/30 text-red-400 text-xs font-semibold hover:bg-red-500/10 transition-colors"><Trash2 className="w-3.5 h-3.5" />{t.deleteAccount}</button>
          </div>
        </section>

        <section className="mt-4 p-5 rounded-2xl border border-navy-800/50 bg-navy-900/50 no-print">
          <div className="flex items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-slate-400" />
              <h2 className="text-sm font-semibold">{t.changePassword}</h2>
            </div>
            <button onClick={() => setShowPassword(!showPassword)} className="text-xs text-slate-400 hover:text-slate-200 transition-colors">{showPassword ? t.hide : t.changePassword}</button>
          </div>
          {showPassword && (
            <div className="grid gap-3 sm:grid-cols-3">
              <input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} placeholder={t.currentPasswordLabel} aria-label={t.currentPasswordLabel} className="px-3 py-2 rounded-lg bg-navy-950 border border-slate-700 text-white placeholder:text-slate-600 text-xs focus:outline-none focus:border-indigo-500 transition-colors" />
              <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder={t.newPasswordLabel} aria-label={t.newPasswordLabel} className="px-3 py-2 rounded-lg bg-navy-950 border border-slate-700 text-white placeholder:text-slate-600 text-xs focus:outline-none focus:border-indigo-500 transition-colors" />
              <button onClick={changePassword} className="px-4 py-2 rounded-lg bg-indigo-500 text-white text-xs font-semibold hover:bg-indigo-400 transition-colors">{t.save}</button>
            </div>
          )}
          {pwMsg && <p className="text-xs text-slate-400 mt-3">{pwMsg}</p>}
        </section>
      </main>
    </div>
  );
}
