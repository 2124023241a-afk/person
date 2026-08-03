"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useI18n } from "@/lib/i18n";
import {
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer,
} from "recharts";
import {
  Activity,
  ArrowRight,
  BookOpen,
  Briefcase,
  Compass,
  Crown,
  Download,
  GraduationCap,
  Lock,
  Puzzle,
  Sparkles,
  Target,
  Trash2,
  TrendingDown,
  TrendingUp,
  UserRound,
  Zap,
} from "lucide-react";

interface Pillar { key: string; score: number; available: boolean; }
interface AssessmentRow { key: string; labelEn: string; labelZh: string; done: boolean; score: number; trend: number | null; level: "high" | "medium" | "low"; href: string; }
interface TalentRow { key: string; nameEn: string; nameZh: string; fitScore: number; }
interface OverviewData {
  user: { name: string; email: string; plan: "free" | "pro" };
  completion: { sixDone: number; mbtiDone: boolean };
  overallScore: number | null;
  pillars: Pillar[];
  assessments: AssessmentRow[];
  mbti: { type: string } | null;
  talent: TalentRow[];
  growth: { inProgress: number; done: number; saved: number };
  shareActive: boolean;
}

const zh = {
  dashboard: "返回",
  title: "个人数据总览",
  subtitle: "把六项测评、偏好类型、人才匹配与成长进度整合到同一份个人档案。",
  completion: "档案完成度",
  mbtiDone: "MBTI 已测",
  overall: "综合得分",
  learning: "学习中课程",
  saved: "已加入",
  doneShort: "已完成",
  plan: "当前方案",
  radarTitle: "能力全景",
  radarNote: "未完成的测评在图中的维度为 0，完成后会实时更新。",
  mbtiTitle: "偏好类型",
  mbtiCta: "查看 MBTI 报告",
  assessmentsTitle: "测评得分",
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
  deleteConfirm: "确定删除账号和全部测评数据？此操作不可撤销。",
  changePassword: "修改密码",
  hide: "收起",
  currentPasswordLabel: "当前密码",
  newPasswordLabel: "新密码（至少 6 位）",
  save: "保存",
  passwordChanged: "密码已更新。",
  passwordError: "密码修改失败，请检查当前密码。",
  loadError: "无法加载个人数据",
  retry: "重试",
};

const en: typeof zh = {
  dashboard: "Dashboard",
  title: "Profile Overview",
  subtitle: "All six assessments, preference type, talent matches, and growth progress in one personal profile.",
  completion: "Profile Completion",
  mbtiDone: "MBTI done",
  overall: "Overall Score",
  learning: "Courses Learning",
  saved: "Saved",
  doneShort: "Done",
  plan: "Plan",
  radarTitle: "Capability Panorama",
  radarNote: "Missing assessments appear as 0 on the chart and update automatically once completed.",
  mbtiTitle: "Preference Type",
  mbtiCta: "View MBTI report",
  assessmentsTitle: "Assessment Scores",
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
  deleteConfirm: "Delete your account and all assessment data? This cannot be undone.",
  changePassword: "Change Password",
  hide: "Hide",
  currentPasswordLabel: "Current password",
  newPasswordLabel: "New password (min 6 characters)",
  save: "Save",
  passwordChanged: "Password updated.",
  passwordError: "Password change failed. Check your current password.",
  loadError: "Unable to load profile data",
  retry: "Retry",
};

const pillarLabels: Record<string, { en: string; zh: string }> = {
  bigFive: { en: "Big Five", zh: "大五人格" },
  multipleIntelligence: { en: "Intelligence", zh: "多元智能" },
  values: { en: "Values", zh: "价值观" },
  eq: { en: "EQ & Social", zh: "情商" },
  capability: { en: "Capability", zh: "能力档案" },
  cognitive: { en: "Cognition", zh: "认知" },
};

const assessmentIcons: Record<string, React.ReactNode> = {
  bigFive: <UserRound className="w-4 h-4" />,
  multipleIntelligence: <Sparkles className="w-4 h-4" />,
  values: <Compass className="w-4 h-4" />,
  eq: <Activity className="w-4 h-4" />,
  capability: <Target className="w-4 h-4" />,
  cognitive: <Zap className="w-4 h-4" />,
};

const assessmentColors: Record<string, { bar: string; chip: string }> = {
  bigFive: { bar: "bg-indigo-500", chip: "text-indigo-400 border-indigo-500/25 bg-indigo-500/10" },
  multipleIntelligence: { bar: "bg-emerald-500", chip: "text-emerald-400 border-emerald-500/25 bg-emerald-500/10" },
  values: { bar: "bg-pink-500", chip: "text-pink-400 border-pink-500/25 bg-pink-500/10" },
  eq: { bar: "bg-cyan-500", chip: "text-cyan-400 border-cyan-500/25 bg-cyan-500/10" },
  capability: { bar: "bg-rose-500", chip: "text-rose-400 border-rose-500/25 bg-rose-500/10" },
  cognitive: { bar: "bg-amber-500", chip: "text-amber-400 border-amber-500/25 bg-amber-500/10" },
};

function Skeleton() {
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" />
      <main className="max-w-5xl mx-auto px-6 py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-64 bg-navy-850/60 rounded-lg" />
          <div className="h-4 w-96 bg-navy-850/60 rounded-lg" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[0, 1, 2, 3].map((i) => <div key={i} className="h-24 bg-navy-850/60 rounded-xl" />)}
          </div>
          <div className="h-80 bg-navy-850/60 rounded-xl" />
          <div className="h-72 bg-navy-850/60 rounded-xl" />
        </div>
      </main>
    </div>
  );
}

export default function ProfileOverviewPage() {
  const router = useRouter();
  const t = useI18n(zh, en);
  const zhMode = t === zh;
  const [data, setData] = useState<OverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [pwMsg, setPwMsg] = useState("");

  useEffect(() => {
    fetch("/api/profile/overview").then((r) => (r.ok ? r.json() : Promise.reject())).then((d) => {
      setData(d);
      setLoading(false);
    }).catch(() => {
      setLoading(false);
      setError(true);
    });
  }, []);

  async function deleteAccount() {
    if (!window.confirm(t.deleteConfirm)) return;
    await fetch("/api/user", { method: "DELETE" });
    router.push("/");
    router.refresh();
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
    dimension: zhMode ? (pillarLabels[p.key]?.zh || p.key) : (pillarLabels[p.key]?.en || p.key),
    score: p.available ? p.score : 0,
  }));
  const levelClass = (l: AssessmentRow["level"]) => l === "high" ? "text-emerald-400 border-emerald-500/25 bg-emerald-500/10" : l === "medium" ? "text-amber-400 border-amber-500/25 bg-amber-500/10" : "text-slate-400 border-slate-600/40 bg-slate-500/10";
  const levelLabel = (l: AssessmentRow["level"]) => l === "high" ? t.levelHigh : l === "medium" ? t.levelMedium : t.levelLow;

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} />
      <main className="max-w-5xl mx-auto px-6 py-8 animate-fade-in">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/15 text-indigo-400 flex items-center justify-center"><UserRound className="w-4 h-4" /></div>
          <h1 className="text-2xl font-semibold tracking-tight">{t.title}</h1>
          {data.user.plan === "pro" && <span className="text-[10px] px-2 py-0.5 rounded-full bg-pink-500/15 text-pink-400 border border-pink-500/25 font-semibold">PRO</span>}
        </div>
        <p className="text-sm text-slate-400 mb-8">{t.subtitle}</p>

        <section className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          <div className="bg-navy-900/80 border border-navy-800/50 rounded-xl p-4">
            <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-2">{t.completion}</p>
            <p className="text-2xl font-bold">{data.completion.sixDone}<span className="text-slate-500 text-sm font-medium">/6</span></p>
            <p className="text-[10px] text-emerald-400 mt-1">{data.completion.mbtiDone ? t.mbtiDone : "MBTI"}</p>
          </div>
          <div className="bg-navy-900/80 border border-navy-800/50 rounded-xl p-4">
            <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-2">{t.overall}</p>
            <p className="text-2xl font-bold text-indigo-400">{data.overallScore ?? "—"}</p>
            <p className="text-[10px] text-slate-500 mt-1">/100</p>
          </div>
          <div className="bg-navy-900/80 border border-navy-800/50 rounded-xl p-4">
            <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-2">{t.learning}</p>
            <p className="text-2xl font-bold text-amber-400">{data.growth.inProgress}</p>
            <p className="text-[10px] text-emerald-400 mt-1">{data.growth.done} {t.levelHigh === "较高" ? "已完成" : "done"}</p>
          </div>
          <div className="bg-navy-900/80 border border-navy-800/50 rounded-xl p-4">
            <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-2">{t.plan}</p>
            <div className="flex items-center gap-2">
              <Crown className={"w-5 h-5 " + (data.user.plan === "pro" ? "text-pink-400" : "text-slate-600")} />
              <p className="text-2xl font-bold">{data.user.plan === "pro" ? "Pro" : "Free"}</p>
            </div>
            {data.shareActive ? <p className="text-[10px] text-emerald-400 mt-1">{t.shareNote}</p> : <p className="text-[10px] text-slate-600 mt-1">{t.shareOff}</p>}
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
          <div className="bg-navy-900/80 border border-navy-800/50 rounded-xl p-6 lg:col-span-2">
            <h2 className="text-sm font-semibold mb-4">{t.radarTitle}</h2>
            <ResponsiveContainer width="100%" height={340}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#24252a" />
                <PolarAngleAxis dataKey="dimension" tick={{ fill: "#9b9ca1", fontSize: 11 }} />
                <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="score" dataKey="score" stroke="#5e6ad2" fill="#5e6ad2" fillOpacity={0.3} />
              </RadarChart>
            </ResponsiveContainer>
            <p className="text-[11px] text-slate-500 mt-3">{t.radarNote}</p>
          </div>
          <div className="space-y-4">
            {data.mbti ? (
              <Link href="/report/mbti/latest" className="block bg-navy-900/80 border border-purple-500/25 rounded-xl p-6 hover:border-purple-500/40 transition-colors">
                <div className="flex items-center gap-2 mb-3">
                  <Puzzle className="w-4 h-4 text-purple-400" />
                  <h2 className="text-sm font-semibold">{t.mbtiTitle}</h2>
                </div>
                <p className="text-3xl font-bold text-purple-400 mb-2">{data.mbti.type}</p>
                <span className="inline-flex items-center gap-1 text-xs text-purple-400">{t.mbtiCta}<ArrowRight className="w-3.5 h-3.5" /></span>
              </Link>
            ) : (
              <Link href="/assessment/mbti" className="block bg-navy-900/80 border border-navy-800/50 rounded-xl p-6 hover:border-purple-500/40 transition-colors">
                <div className="flex items-center gap-2 mb-3">
                  <Puzzle className="w-4 h-4 text-slate-500" />
                  <h2 className="text-sm font-semibold text-slate-400">MBTI</h2>
                </div>
                <p className="text-sm text-slate-500 mb-2">{t.notDone}</p>
                <span className="inline-flex items-center gap-1 text-xs text-purple-400">MBTI<ArrowRight className="w-3.5 h-3.5" /></span>
              </Link>
            )}
            <Link href="/growth" className="block bg-navy-900/80 border border-cyan-500/25 rounded-xl p-6 hover:border-cyan-500/40 transition-colors">
              <div className="flex items-center gap-2 mb-3">
                <GraduationCap className="w-4 h-4 text-cyan-400" />
                <h2 className="text-sm font-semibold">{t.growthTitle}</h2>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed mb-2">{t.growthDesc.replace("{saved}", String(data.growth.saved)).replace("{inProgress}", String(data.growth.inProgress)).replace("{done}", String(data.growth.done))}</p>
              <span className="inline-flex items-center gap-1 text-xs text-cyan-400">{t.growthCta}<ArrowRight className="w-3.5 h-3.5" /></span>
            </Link>
          </div>
        </section>

        <section className="bg-navy-900/80 border border-navy-800/50 rounded-xl p-6 mb-8">
          <h2 className="text-sm font-semibold mb-5">{t.assessmentsTitle}</h2>
          <div className="space-y-3">
            {data.assessments.map((a) => {
              const color = assessmentColors[a.key] || assessmentColors.bigFive;
              return (
                <Link key={a.key} href={a.href} className="flex items-center gap-4 p-3 rounded-lg border border-transparent hover:border-navy-700/60 hover:bg-navy-850/40 transition-colors">
                  <div className={"w-9 h-9 rounded-lg flex items-center justify-center shrink-0 " + color.chip}>{assessmentIcons[a.key] || <Activity className="w-4 h-4" />}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-3 mb-1.5">
                      <p className="text-xs font-medium truncate">{zhMode ? a.labelZh : a.labelEn}</p>
                      <div className="flex items-center gap-2 shrink-0">
                        {a.done && a.trend !== null && (
                          <span className={"text-[10px] font-mono " + (a.trend >= 0 ? "text-emerald-400" : "text-red-400")}>
                            {a.trend >= 0 ? <TrendingUp className="w-3 h-3 inline mr-0.5" /> : <TrendingDown className="w-3 h-3 inline mr-0.5" />}{a.trend >= 0 ? "+" : ""}{a.trend}
                          </span>
                        )}
                        <span className={"text-[10px] px-1.5 py-0.5 rounded-full border font-medium " + (a.done ? levelClass(a.level) : "text-slate-600 border-slate-700 bg-navy-850/50")}>{a.done ? levelLabel(a.level) : t.notDone}</span>
                      </div>
                    </div>
                    <div className="h-1.5 bg-navy-850/50 rounded-full overflow-hidden">
                      <div className={"h-full rounded-full " + color.bar} style={{ width: (a.done ? a.score : 0) + "%" }} />
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-500 shrink-0">{t.report}<ArrowRight className="w-3 h-3 inline ml-0.5" /></span>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="bg-navy-900/80 border border-emerald-500/20 rounded-xl p-6">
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
                      <p className="text-xs font-medium group-hover:text-emerald-300 transition-colors">{r.nameEn}<span className="text-slate-500 ml-1.5">{r.nameZh}</span></p>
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

          <div className="bg-navy-900/80 border border-navy-800/50 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="w-4 h-4 text-cyan-400" />
              <h2 className="text-sm font-semibold">{t.growthTitle}</h2>
            </div>
            <div className="grid grid-cols-3 gap-3 mb-5">
              {[
                { label: t.saved, value: data.growth.saved, color: "text-slate-300" },
                { label: t.learning, value: data.growth.inProgress, color: "text-amber-400" },
                { label: t.doneShort, value: data.growth.done, color: "text-emerald-400" },
              ].map((s) => (
                <div key={s.label} className="rounded-lg bg-navy-950 border border-navy-800/50 p-3 text-center">
                  <p className={"text-xl font-bold " + s.color}>{s.value}</p>
                  <p className="text-[10px] text-slate-500 mt-1">{s.label}</p>
                </div>
              ))}
            </div>
            <Link href="/growth" className="inline-flex items-center gap-1 text-xs text-cyan-400">{t.growthCta}<ArrowRight className="w-3 h-3" /></Link>
          </div>
        </section>

        <section className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-xl border border-navy-800/50 bg-navy-900/50 no-print">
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

        <section className="mt-4 p-5 rounded-xl border border-navy-800/50 bg-navy-900/50 no-print">
          <div className="flex items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-slate-400" />
              <h2 className="text-sm font-semibold">{t.changePassword}</h2>
            </div>
            <button onClick={() => setShowPassword(!showPassword)} className="text-xs text-slate-400 hover:text-slate-200 transition-colors">{showPassword ? t.hide : t.changePassword}</button>
          </div>
          {showPassword && (
            <div className="grid gap-3 sm:grid-cols-3">
              <input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} placeholder={t.currentPasswordLabel} className="px-3 py-2 rounded-lg bg-navy-950 border border-slate-700 text-white placeholder:text-slate-600 text-xs focus:outline-none focus:border-indigo-500 transition-colors" />
              <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder={t.newPasswordLabel} className="px-3 py-2 rounded-lg bg-navy-950 border border-slate-700 text-white placeholder:text-slate-600 text-xs focus:outline-none focus:border-indigo-500 transition-colors" />
              <button onClick={changePassword} className="px-4 py-2 rounded-lg bg-indigo-500 text-white text-xs font-semibold hover:bg-indigo-400 transition-colors">{t.save}</button>
            </div>
          )}
          {pwMsg && <p className="text-xs text-slate-400 mt-3">{pwMsg}</p>}
        </section>
      </main>
    </div>
  );
}
