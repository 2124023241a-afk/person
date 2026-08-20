"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useI18n, useLang } from "@/lib/i18n";
import { createStorageStore, useStorageValue } from "@/lib/local-storage";
import { teamEn, teamJa, teamZh } from "@/lib/enterprise-team-strings";
import {
  buildTeamSummary,
  parseShareInput,
  teamToCsv,
  type TeamCandidateProfile,
  type TeamRoleFit,
} from "@/lib/team-report";
import {
  Download,
  ExternalLink,
  FileText,
  Printer,
  RefreshCw,
  ShieldCheck,
  Trash2,
  UserRound,
  Users,
  X,
} from "lucide-react";

interface ApiRole {
  role: { key: string; nameEn: string; nameZh: string; nameJa: string };
  fitScore: number;
  coverage: number;
}

interface ApiShareData {
  profile?: { name?: string; sharedAt?: string };
  report?: {
    topRole?: ApiRole | null;
    roles?: ApiRole[];
  };
  ability?: { credibilityIndex?: number };
  evidenceChain?: {
    objectiveTasks?: number;
    portfolioItems?: number;
    coursesDone?: number;
    lessonsDone?: number;
    reviews?: number;
    streak?: number;
  };
}

const STORAGE_KEY = "mq-team-candidate-tokens-v1";

const tokenStore = createStorageStore<string[]>(
  STORAGE_KEY,
  (raw) => {
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw) as unknown;
      return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : null;
    } catch {
      return null;
    }
  }
);

function mapRole(role: ApiRole): TeamRoleFit {
  return {
    roleKey: role.role.key,
    nameEn: role.role.nameEn,
    nameZh: role.role.nameZh,
    nameJa: role.role.nameJa,
    fitScore: Number(role.fitScore) || 0,
    coverage: Number(role.coverage) || 0,
  };
}

function mapCandidate(token: string, data: ApiShareData): TeamCandidateProfile | null {
  if (!data.report) return null;
  return {
    token,
    name: data.profile?.name || "Candidate",
    sharedAt: data.profile?.sharedAt || "",
    topRole: data.report.topRole ? mapRole(data.report.topRole) : null,
    roles: Array.isArray(data.report.roles) ? data.report.roles.map(mapRole) : [],
    credibility: typeof data.ability?.credibilityIndex === "number" ? data.ability.credibilityIndex : 0,
    evidenceChain: {
      objectiveTasks: data.evidenceChain?.objectiveTasks || 0,
      portfolioItems: data.evidenceChain?.portfolioItems || 0,
      coursesDone: data.evidenceChain?.coursesDone || 0,
      lessonsDone: data.evidenceChain?.lessonsDone || 0,
      reviews: data.evidenceChain?.reviews || 0,
      streak: data.evidenceChain?.streak || 0,
    },
  };
}

export default function TeamWorkbench() {
  const t = useI18n(teamZh, teamEn, teamJa);
  const { lang } = useLang();
  const tokensValue = useStorageValue(tokenStore);
  const tokens = useMemo(() => tokensValue ?? [], [tokensValue]);
  const [candidates, setCandidates] = useState<TeamCandidateProfile[]>([]);
  const [input, setInput] = useState("");
  const [invalid, setInvalid] = useState<string[]>([]);
  const [duplicateCount, setDuplicateCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);
  const loadIdRef = useRef(0);

  useEffect(() => {
    const runId = ++loadIdRef.current;
    async function load() {
      const loaded: TeamCandidateProfile[] = [];
      const failed: string[] = [];
      for (const token of tokens) {
        try {
          const res = await fetch(`/api/share/${encodeURIComponent(token)}`);
          if (!res.ok) {
            failed.push(token);
            continue;
          }
          const data = (await res.json()) as ApiShareData;
          const candidate = mapCandidate(token, data);
          if (candidate) loaded.push(candidate);
          else failed.push(token);
        } catch {
          failed.push(token);
        }
      }
      if (runId === loadIdRef.current) {
        setCandidates(loaded);
        setInvalid(failed);
        setLoading(false);
      }
    }
    void load();
    return () => {
      loadIdRef.current += 1;
    };
  }, [tokens, refreshKey]);

  const summary = useMemo(() => buildTeamSummary(candidates), [candidates]);
  const zhMode = t === teamZh;

  function roleName(role: { nameEn: string; nameZh: string; nameJa: string } | null | undefined) {
    if (!role) return "-";
    return lang === "ja" ? role.nameJa : zhMode ? role.nameZh : role.nameEn;
  }

  function handleAdd(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = parseShareInput(input);
    if (parsed.length === 0) return;
    const existing = new Set(tokens);
    const fresh = parsed.filter((token) => !existing.has(token));
    tokenStore.write(Array.from(new Set([...tokens, ...fresh])));
    setDuplicateCount(parsed.length - fresh.length);
    setLoading(true);
    setInput("");
  }

  function handleRemove(token: string) {
    tokenStore.write(tokens.filter((item) => item !== token));
    setLoading(true);
  }

  function handleClear() {
    tokenStore.write([]);
    setCandidates([]);
    setInvalid([]);
    setDuplicateCount(0);
    setLoading(true);
  }

  function handleRefresh() {
    setLoading(true);
    setRefreshKey((value) => value + 1);
  }

  function exportCsv() {
    const blob = new Blob(["\uFEFF" + teamToCsv(candidates)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `mindquest-team-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader backTo="/enterprise" backLabel={t.back} />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
        <div className="mb-7">
          <span className="mq-chip mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            {t.badge}
          </span>
          <h1 className="text-2xl font-semibold mb-2">{t.title}</h1>
          <p className="text-sm text-slate-400 leading-relaxed max-w-3xl">{t.subtitle}</p>
        </div>

        <section className="mq-surface rounded-xl p-5 mb-6">
          <form onSubmit={handleAdd} className="flex flex-col sm:flex-row gap-3">
            <label className="sr-only" htmlFor="share-links">{t.addButton}</label>
            <input
              id="share-links"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={t.addPlaceholder}
              className="mq-input flex-1 min-w-0 text-xs"
            />
            <button type="submit" className="mq-primary-btn px-4 py-2 text-xs shrink-0">
              <UserRound className="w-3.5 h-3.5" />
              {t.addButton}
            </button>
          </form>
          {(invalid.length > 0 || duplicateCount > 0) && (
            <div className="mt-3 space-y-2 text-xs">
              {invalid.length > 0 && (
                <p className="flex items-start gap-2 text-amber-400">
                  <X className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                  <span>{t.invalid}: {invalid.join(", ")}</span>
                </p>
              )}
              {duplicateCount > 0 && (
                <p className="text-slate-500">{duplicateCount} {t.duplicate}</p>
              )}
            </div>
          )}
        </section>

        {candidates.length > 0 ? (
          <>
            <section className="mq-surface rounded-xl p-5 mb-6">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-indigo-400" />
                  <h2 className="text-sm font-semibold">{t.summaryTitle}</h2>
                </div>
                <div className="flex items-center gap-2">
                  <button type="button" onClick={handleRefresh} className="mq-ghost-btn px-3 py-1.5 text-xs">
                    <RefreshCw className="w-3.5 h-3.5" />
                    {t.refresh}
                  </button>
                  <button type="button" onClick={handleClear} className="mq-ghost-btn px-3 py-1.5 text-xs">
                    <Trash2 className="w-3.5 h-3.5" />
                    {t.clear}
                  </button>
                  <button type="button" onClick={exportCsv} className="mq-ghost-btn px-3 py-1.5 text-xs">
                    <Download className="w-3.5 h-3.5" />
                    {t.export}
                  </button>
                  <button type="button" onClick={() => window.print()} className="mq-ghost-btn px-3 py-1.5 text-xs">
                    <Printer className="w-3.5 h-3.5" />
                    {t.print}
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-2xl font-semibold mq-numeral">{summary.candidateCount}</p>
                  <p className="text-[10px] text-slate-500 mt-1">{t.candidates}</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-2xl font-semibold mq-numeral">{summary.averageTopFit}<span className="text-sm text-slate-500">%</span></p>
                  <p className="text-[10px] text-slate-500 mt-1">{t.averageFit}</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 min-w-0">
                  <p className="text-lg font-semibold truncate">{roleName(candidates.find((c) => c.topRole?.roleKey === summary.topRoleKey)?.topRole)}</p>
                  <p className="text-[10px] text-slate-500 mt-1">{t.commonRole} ・ {summary.topRoleCount}/{summary.candidateCount}</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-2xl font-semibold mq-numeral">{summary.averageCredibility}<span className="text-sm text-slate-500">/100</span></p>
                  <p className="text-[10px] text-slate-500 mt-1">{t.avgCredibility}</p>
                </div>
              </div>
              <div className="mb-5">
                <div className="flex items-center gap-2 mb-3">
                  <FileText className="w-4 h-4 text-cyan-400" />
                  <h3 className="text-xs font-semibold">{t.evidenceTitle}</h3>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                  {[
                    { label: t.objectiveTasks, value: summary.evidenceTotals.objectiveTasks },
                    { label: t.portfolio, value: summary.evidenceTotals.portfolioItems },
                    { label: t.courses, value: summary.evidenceTotals.coursesDone },
                    { label: t.lessons, value: summary.evidenceTotals.lessonsDone },
                    { label: t.reviews, value: summary.evidenceTotals.reviews },
                    { label: t.longestStreak, value: summary.evidenceTotals.streak },
                  ].map((item) => (
                    <div key={item.label} className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5">
                      <p className="text-lg font-semibold text-slate-100 mq-numeral">{item.value}</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>
              <h3 className="text-xs font-semibold mb-3">{t.distributionTitle}</h3>
              <div className="space-y-3">
                {summary.roleFit.slice(0, 6).map((role) => (
                  <div key={role.roleKey} className="flex items-center gap-3">
                    <span className="w-32 sm:w-44 text-xs truncate shrink-0">{roleName(role)}</span>
                    <div className="flex-1 h-2 bg-navy-850/50 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 rounded-full" style={{ width: role.averageFit + "%" }} />
                    </div>
                    <span className="w-16 text-right text-xs text-indigo-400 shrink-0 mq-numeral">{role.averageFit}%</span>
                    <span className="w-20 text-right text-[10px] text-slate-500 shrink-0">{t.coverage} {role.coverageCount}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="mq-surface rounded-xl overflow-hidden mb-6">
              <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-emerald-400" />
                  <h2 className="text-sm font-semibold">{t.tableTitle}</h2>
                </div>
                <span className="text-[10px] text-slate-500">{t.candidates}: {candidates.length}</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs min-w-[900px]">
                  <thead>
                    <tr className="text-[10px] uppercase tracking-wide text-slate-500 border-b border-white/10">
                      <th className="px-5 py-3 font-medium">{t.name}</th>
                      <th className="px-3 py-3 font-medium">{t.topRole}</th>
                      <th className="px-3 py-3 font-medium">{t.fit}</th>
                      <th className="px-3 py-3 font-medium">{t.evidence}</th>
                      <th className="px-3 py-3 font-medium">{t.credibility}</th>
                      <th className="px-3 py-3 font-medium">{t.shared}</th>
                      <th className="px-5 py-3 font-medium text-right">{t.actions}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {candidates.map((candidate) => (
                      <tr key={candidate.token} className="hover:bg-white/[0.03] transition-colors">
                        <td className="px-5 py-3 font-medium text-slate-200 whitespace-nowrap">{candidate.name}</td>
                        <td className="px-3 py-3 text-slate-300 whitespace-nowrap">{roleName(candidate.topRole)}</td>
                        <td className="px-3 py-3 text-indigo-400 mq-numeral whitespace-nowrap">{candidate.topRole?.fitScore ?? "-"}%</td>
                        <td className="px-3 py-3 text-slate-400 whitespace-nowrap">
                          {candidate.evidenceChain.objectiveTasks} ・ {candidate.evidenceChain.portfolioItems} ・ {candidate.evidenceChain.coursesDone}
                        </td>
                        <td className="px-3 py-3 text-slate-300 mq-numeral whitespace-nowrap">{candidate.credibility}/100</td>
                        <td className="px-3 py-3 text-slate-500 whitespace-nowrap">
                          {candidate.sharedAt
                            ? new Date(candidate.sharedAt).toLocaleDateString(lang === "ja" ? "ja-JP" : zhMode ? "zh-CN" : "en-US", { year: "numeric", month: "short", day: "numeric" })
                            : "-"}
                        </td>
                        <td className="px-5 py-3">
                          <div className="flex items-center justify-end gap-2">
                            <Link
                              href={`/share/${candidate.token}`}
                              target="_blank"
                              rel="noreferrer"
                              className="mq-nav-link whitespace-nowrap"
                              data-track-event="team_candidate_open"
                            >
                              {t.open}
                              <ExternalLink className="w-3 h-3" />
                            </Link>
                            <button type="button" onClick={() => handleRemove(candidate.token)} className="mq-nav-link whitespace-nowrap">
                              <Trash2 className="w-3.5 h-3.5" />
                              <span className="sr-only">{t.remove}</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        ) : loading ? (
          <section className="mq-surface rounded-xl p-8 mb-6 text-center">
            <RefreshCw className="w-5 h-5 text-indigo-400 mx-auto mb-3 animate-spin" />
            <p className="text-sm text-slate-400">{t.loading}</p>
          </section>
        ) : (
          <section className="mq-surface rounded-xl p-10 mb-6 text-center">
            <Users className="w-6 h-6 text-indigo-400 mx-auto mb-3" />
            <h2 className="text-sm font-semibold mb-1">{t.emptyTitle}</h2>
            <p className="text-xs text-slate-500 max-w-xl mx-auto leading-relaxed">{t.emptyDesc}</p>
          </section>
        )}

        <section className="rounded-2xl mq-surface mq-surface-rich p-6">
          <div className="flex items-center gap-2 mb-1">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <h2 className="text-sm font-semibold">{t.privacyTitle}</h2>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed max-w-3xl">{t.privacyDesc}</p>
        </section>
      </main>
    </div>
  );
}
