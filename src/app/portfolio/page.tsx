"use client";

import { useEffect, useState } from "react";
import AppHeader from "@/components/app-header";
import { useI18n, useLang } from "@/lib/i18n";
import { showToast } from "@/lib/toast";
import { Briefcase, ExternalLink, FolderKanban, Plus, Save, Trash2, X } from "lucide-react";

interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  evidenceType: string;
  evidenceUrl: string;
  roleKey: string;
  abilityTags: string[];
  monthsActive: number;
  outcome: string;
  sourceNote: string;
  createdAt: string;
  updatedAt: string;
}

const zh = {
  back: "返回",
  title: "作品集证据",
  subtitle: "用可验证的项目、证书、成果和作品链接支撑你的能力画像。企业分享页会展示这些证据。",
  empty: "还没有作品集证据。添加第一个作品、证书或可验证成果。",
  add: "添加证据",
  cancel: "取消",
  save: "保存",
  titleLabel: "标题",
  titlePlaceholder: "例如：数据分析自动化项目",
  descLabel: "说明",
  descPlaceholder: "你在项目中做了什么、承担什么角色、如何验证成果。",
  typeLabel: "证据类型",
  urlLabel: "证据链接",
  urlPlaceholder: "https://... 可公开验证的链接",
  roleLabel: "申请角色",
  rolePlaceholder: "例如：产品经理 / data-scientist",
  tagsLabel: "能力标签",
  tagsPlaceholder: "数据分析, 项目管理, 沟通表达",
  monthsLabel: "持续时长（月）",
  outcomeLabel: "成果关键词",
  outcomePlaceholder: "例如：效率提升 40%，服务 5 万用户",
  sourceLabel: "权威说明",
  sourcePlaceholder: "例如：证书由官方机构颁发；作品链接可公开访问。",
  items: "证据条目",
  months: "累计时长",
  monthsUnit: "月",
  verifiable: "可验证链接",
  tags: "覆盖能力",
  edit: "编辑",
  delete: "删除",
  deleted: "已删除",
  saved: "已保存",
  typeProject: "项目作品",
  typeCertification: "证书资质",
  typePublication: "发表成果",
  typeArtefact: "实物/数字作品",
  typeWorkSample: "工作样例",
  loadError: "无法加载作品集。",
  noUrl: "无链接",
  required: "请填写标题",
  saveError: "保存失败，请检查内容后重试。",
  strengthTitle: "如何让证据更有说服力",
  strengthDesc: "优先填写可公开访问的链接；说明你的角色、结果和验证方式，企业才能快速核验。",
  suggestionLabel: "快速添加能力标签",
  basicInfo: "基本信息",
  verification: "核验信息",
};

const en: typeof zh = {
  back: "Back",
  title: "Portfolio Evidence",
  subtitle: "Support your ability profile with verifiable projects, certificates, outcomes, and work samples. These appear on the enterprise share page.",
  empty: "No portfolio evidence yet. Add your first project, certificate, or verifiable outcome.",
  add: "Add Evidence",
  cancel: "Cancel",
  save: "Save",
  titleLabel: "Title",
  titlePlaceholder: "e.g. Data analytics automation project",
  descLabel: "Description",
  descPlaceholder: "What you did, your role, and how the outcome can be verified.",
  typeLabel: "Evidence Type",
  urlLabel: "Evidence Link",
  urlPlaceholder: "https://... publicly verifiable link",
  roleLabel: "Target Role",
  rolePlaceholder: "e.g. product-manager / data-scientist",
  tagsLabel: "Ability Tags",
  tagsPlaceholder: "Data analysis, project management, communication",
  monthsLabel: "Duration (months)",
  outcomeLabel: "Outcome Keywords",
  outcomePlaceholder: "e.g. 40% efficiency gain, 50k users served",
  sourceLabel: "Authority Note",
  sourcePlaceholder: "e.g. certificate issued by an official body; link is publicly accessible.",
  items: "Evidence Items",
  months: "Total Months",
  monthsUnit: "mo",
  verifiable: "Verifiable Links",
  tags: "Covered Abilities",
  edit: "Edit",
  delete: "Delete",
  deleted: "Deleted",
  saved: "Saved",
  typeProject: "Project",
  typeCertification: "Certification",
  typePublication: "Publication",
  typeArtefact: "Artefact",
  typeWorkSample: "Work Sample",
  loadError: "Unable to load portfolio.",
  noUrl: "No link",
  required: "Title is required",
  saveError: "Save failed. Check the content and try again.",
  strengthTitle: "How to make evidence more credible",
  strengthDesc: "Prefer publicly accessible links, and describe your role, results, and how the work can be verified.",
  suggestionLabel: "Quick-add ability tags",
  basicInfo: "Basic Information",
  verification: "Verification Details",
};

const ja: typeof zh = {
  back: "戻る",
  title: "ポートフォリオ証拠",
  subtitle: "検証可能なプロジェクト、資格、成果、作品リンクで能力プロフィールを裏付けます。企業共有ページに表示されます。",
  empty: "ポートフォリオ証拠はまだありません。最初のプロジェクトや資格、検証可能な成果を追加してください。",
  add: "証拠を追加",
  cancel: "キャンセル",
  save: "保存",
  titleLabel: "タイトル",
  titlePlaceholder: "例：データ分析自動化プロジェクト",
  descLabel: "説明",
  descPlaceholder: "担当した内容、役割、成果の検証方法を記入します。",
  typeLabel: "証拠タイプ",
  urlLabel: "証拠リンク",
  urlPlaceholder: "https://... 公開検証可能なリンク",
  roleLabel: "対象ロール",
  rolePlaceholder: "例：product-manager / data-scientist",
  tagsLabel: "能力タグ",
  tagsPlaceholder: "データ分析, プロジェクト管理, コミュニケーション",
  monthsLabel: "期間（ヶ月）",
  outcomeLabel: "成果キーワード",
  outcomePlaceholder: "例：効率40%向上、5万人に提供",
  sourceLabel: "権威性の注記",
  sourcePlaceholder: "例：公式機関が発行した資格、リンクは公開可能。",
  items: "証拠アイテム",
  months: "累計期間",
  monthsUnit: "ヶ月",
  verifiable: "検証可能なリンク",
  tags: "対応能力",
  edit: "編集",
  delete: "削除",
  deleted: "削除しました",
  saved: "保存しました",
  typeProject: "プロジェクト",
  typeCertification: "資格",
  typePublication: "発表成果",
  typeArtefact: "作品",
  typeWorkSample: "業務サンプル",
  loadError: "ポートフォリオを読み込めませんでした。",
  noUrl: "リンクなし",
  required: "タイトルを入力してください",
  saveError: "保存に失敗しました。内容を確認して再試行してください。",
  strengthTitle: "証拠の説得力を高めるには",
  strengthDesc: "公開アクセス可能なリンクを優先し、役割・成果・検証方法を説明すると、企業はすぐに確認できます。",
  suggestionLabel: "能力タグを追加",
  basicInfo: "基本情報",
  verification: "検証情報",
};

const TYPES = ["project", "certification", "publication", "artefact", "work-sample"] as const;

const emptyForm = {
  title: "",
  description: "",
  evidenceType: "project",
  evidenceUrl: "",
  roleKey: "",
  abilityTags: "",
  monthsActive: "",
  outcome: "",
  sourceNote: "",
};

const TAG_SUGGESTIONS = [
  { zh: "数据分析", en: "Data analysis", ja: "データ分析" },
  { zh: "项目管理", en: "Project management", ja: "プロジェクト管理" },
  { zh: "沟通表达", en: "Communication", ja: "コミュニケーション" },
  { zh: "领导力", en: "Leadership", ja: "リーダーシップ" },
  { zh: "产品设计", en: "Product design", ja: "プロダクトデザイン" },
  { zh: "编程开发", en: "Development", ja: "開発" },
  { zh: "团队协作", en: "Teamwork", ja: "チームワーク" },
  { zh: "问题解决", en: "Problem solving", ja: "問題解決" },
  { zh: "时间管理", en: "Time management", ja: "時間管理" },
  { zh: "写作", en: "Writing", ja: "ライティング" },
] as const;

export default function PortfolioPage() {
  const t = useI18n(zh, en, ja);
  const { lang } = useLang();
  const [items, setItems] = useState<PortfolioItem[] | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);

  function load() {
    fetch("/api/portfolio")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => setItems(data.items || []))
      .catch(() => setItems([]));
  }

  useEffect(() => {
    load();
  }, []);

  function startAdd() {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  }

  function startEdit(item: PortfolioItem) {
    setEditingId(item.id);
    setForm({
      title: item.title,
      description: item.description,
      evidenceType: item.evidenceType,
      evidenceUrl: item.evidenceUrl,
      roleKey: item.roleKey,
      abilityTags: item.abilityTags.join(", "),
      monthsActive: String(item.monthsActive),
      outcome: item.outcome,
      sourceNote: item.sourceNote,
    });
    setShowForm(true);
  }

  async function save() {
    if (!form.title.trim()) {
      showToast(t.required, "error");
      return;
    }
    setSaving(true);
    const payload = {
      ...form,
      abilityTags: form.abilityTags.split(",").map((tag) => tag.trim()).filter(Boolean),
      monthsActive: Number(form.monthsActive) || 0,
    };
    const res = await fetch(editingId ? `/api/portfolio/${editingId}` : "/api/portfolio", {
      method: editingId ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setSaving(false);
    if (!res.ok) {
      showToast(t.saveError, "error");
      return;
    }
    showToast(t.saved, "success");
    setShowForm(false);
    setEditingId(null);
    load();
  }

  async function remove(item: PortfolioItem) {
    const res = await fetch(`/api/portfolio/${item.id}`, { method: "DELETE" });
    if (!res.ok) return;
    showToast(t.deleted, "success");
    load();
  }

  const stats = items ? {
    count: items.length,
    months: items.reduce((s, item) => s + (item.monthsActive || 0), 0),
    verifiable: items.filter((item) => item.evidenceUrl && /^https?:\/\//.test(item.evidenceUrl)).length,
    tags: new Set(items.flatMap((item) => item.abilityTags)).size,
  } : { count: 0, months: 0, verifiable: 0, tags: 0 };

  function addSuggestion(tag: string) {
    const current = form.abilityTags.split(",").map((item) => item.trim()).filter(Boolean);
    if (current.includes(tag)) return;
    setForm({ ...form, abilityTags: [...current, tag].join(", ") });
  }

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/profile" backLabel={t.back} />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
        <div className="mq-page-head">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center"><Briefcase className="w-4 h-4" /></div>
              <h1 className="text-2xl font-semibold">{t.title}</h1>
            </div>
            <p className="text-sm text-slate-400 max-w-2xl">{t.subtitle}</p>
          </div>
          <button onClick={startAdd} className="mq-primary-btn px-4 py-2 text-sm"><Plus className="w-4 h-4" />{t.add}</button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {[
            { label: t.items, value: stats.count, accent: "text-emerald-400 bg-emerald-500/15" },
            { label: t.months, value: `${Math.round(stats.months)} ${t.monthsUnit}`, accent: "text-cyan-400 bg-cyan-500/15" },
            { label: t.verifiable, value: stats.verifiable, accent: "text-violet-400 bg-violet-500/15" },
            { label: t.tags, value: stats.tags, accent: "text-amber-400 bg-amber-500/15" },
          ].map((card) => (
            <div key={card.label} className="mq-surface rounded-xl p-4">
              <div className={"w-8 h-8 rounded-lg flex items-center justify-center mb-3 " + card.accent}><span className="w-4 h-4" /></div>
              <p className="text-[10px] text-slate-500 mb-1">{card.label}</p>
              <p className="text-xl font-semibold mq-numeral">{card.value}</p>
            </div>
          ))}
        </div>

        <section className="mb-6 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-5 flex items-start gap-3">
          <FolderKanban className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
          <div>
            <p className="text-xs font-semibold text-emerald-300 mb-1">{t.strengthTitle}</p>
            <p className="text-xs text-slate-400 leading-relaxed">{t.strengthDesc}</p>
          </div>
        </section>

        {showForm && (
          <section className="mq-surface rounded-xl p-5 mb-8 border border-emerald-500/20">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold flex items-center gap-2"><FolderKanban className="w-4 h-4 text-emerald-400" />{editingId ? t.edit : t.add}</h2>
              <button onClick={() => setShowForm(false)} className="mq-ghost-btn px-2 py-1"><X className="w-3.5 h-3.5" /></button>
            </div>
            <p className="text-[10px] uppercase tracking-wider text-slate-500 mb-2">{t.basicInfo}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="block">
                <span className="text-xs text-slate-400 mb-1 block">{t.titleLabel}</span>
                <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder={t.titlePlaceholder} className="mq-input w-full" />
              </label>
              <label className="block">
                <span className="text-xs text-slate-400 mb-1 block">{t.typeLabel}</span>
                <select value={form.evidenceType} onChange={(e) => setForm({ ...form, evidenceType: e.target.value })} className="mq-input w-full">
                  {TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type === "project" ? t.typeProject : type === "certification" ? t.typeCertification : type === "publication" ? t.typePublication : type === "artefact" ? t.typeArtefact : t.typeWorkSample}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="text-xs text-slate-400 mb-1 block">{t.urlLabel}</span>
                <input value={form.evidenceUrl} onChange={(e) => setForm({ ...form, evidenceUrl: e.target.value })} placeholder={t.urlPlaceholder} className="mq-input w-full" />
              </label>
              <label className="block">
                <span className="text-xs text-slate-400 mb-1 block">{t.roleLabel}</span>
                <input list="portfolio-role-options" value={form.roleKey} onChange={(e) => setForm({ ...form, roleKey: e.target.value })} placeholder={t.rolePlaceholder} className="mq-input w-full" />
                <datalist id="portfolio-role-options">
                  {["product-manager", "data-scientist", "software-engineer", "designer", "marketing", "sales", "hr", "operations", "finance", "consultant", "teacher", "entrepreneur"].map((role) => <option key={role} value={role} />)}
                </datalist>
              </label>
              <label className="block">
                <span className="text-xs text-slate-400 mb-1 block">{t.tagsLabel}</span>
                <input value={form.abilityTags} onChange={(e) => setForm({ ...form, abilityTags: e.target.value })} placeholder={t.tagsPlaceholder} className="mq-input w-full" />
              </label>
              <div className="block md:col-span-2">
                <span className="text-xs text-slate-400 mb-1 block">{t.suggestionLabel}</span>
                <div className="flex flex-wrap gap-1.5">
                  {TAG_SUGGESTIONS.map((tag) => (
                    <button key={tag.zh} type="button" onClick={() => addSuggestion(lang === "zh" ? tag.zh : lang === "ja" ? tag.ja : tag.en)} className="text-[10px] px-2 py-1 rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 hover:bg-cyan-500/20 transition-colors">{lang === "zh" ? tag.zh : lang === "ja" ? tag.ja : tag.en}</button>
                  ))}
                </div>
              </div>
              <label className="block">
                <span className="text-xs text-slate-400 mb-1 block">{t.monthsLabel}</span>
                <input type="number" min={0} max={120} value={form.monthsActive} onChange={(e) => setForm({ ...form, monthsActive: e.target.value })} className="mq-input w-full" />
              </label>
            </div>
            <p className="text-[10px] uppercase tracking-wider text-slate-500 mt-4 mb-2">{t.verification}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="block md:col-span-2">
                <span className="text-xs text-slate-400 mb-1 block">{t.outcomeLabel}</span>
                <input value={form.outcome} onChange={(e) => setForm({ ...form, outcome: e.target.value })} placeholder={t.outcomePlaceholder} className="mq-input w-full" />
              </label>
              <label className="block md:col-span-2">
                <span className="text-xs text-slate-400 mb-1 block">{t.descLabel}</span>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder={t.descPlaceholder} rows={3} className="mq-input w-full resize-none" />
              </label>
              <label className="block md:col-span-2">
                <span className="text-xs text-slate-400 mb-1 block">{t.sourceLabel}</span>
                <input value={form.sourceNote} onChange={(e) => setForm({ ...form, sourceNote: e.target.value })} placeholder={t.sourcePlaceholder} className="mq-input w-full" />
              </label>
            </div>
            <div className="mt-4 flex gap-3">
              <button onClick={save} disabled={saving} className="mq-primary-btn px-4 py-2 text-sm"><Save className="w-4 h-4" />{t.save}</button>
              <button onClick={() => setShowForm(false)} className="mq-ghost-btn px-4 py-2 text-sm">{t.cancel}</button>
            </div>
          </section>
        )}

        {!items ? (
          <div className="flex items-center justify-center py-20"><div className="w-5 h-5 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" /></div>
        ) : items.length === 0 ? (
          <div className="mq-surface rounded-xl p-10 text-center">
            <FolderKanban className="w-8 h-8 text-slate-600 mx-auto mb-3" />
            <p className="text-sm text-slate-500">{t.empty}</p>
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((item) => (
              <div key={item.id} className="mq-surface mq-hover-glow rounded-xl p-5">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="text-sm font-semibold text-slate-100 break-words">{item.title}</h3>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        {item.evidenceType === "project" ? t.typeProject : item.evidenceType === "certification" ? t.typeCertification : item.evidenceType === "publication" ? t.typePublication : item.evidenceType === "artefact" ? t.typeArtefact : t.typeWorkSample}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 break-words">{item.description || "—"}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button onClick={() => startEdit(item)} className="mq-ghost-btn px-3 py-1.5 text-xs">{t.edit}</button>
                    <button onClick={() => remove(item)} className="mq-ghost-btn px-3 py-1.5 text-xs text-rose-400"><Trash2 className="w-3.5 h-3.5" />{t.delete}</button>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {item.abilityTags.map((tag) => (
                    <span key={tag} className="text-[10px] px-2 py-0.5 rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">{tag}</span>
                  ))}
                  {item.roleKey && <span className="text-[10px] px-2 py-0.5 rounded-md bg-violet-500/10 text-violet-400 border border-violet-500/20">{item.roleKey}</span>}
                </div>
                <div className="flex flex-wrap items-center gap-3 text-[10px] text-slate-500">
                  <span>{t.monthsLabel}: {Math.round(item.monthsActive)}</span>
                  {item.evidenceUrl ? (
                    <a href={item.evidenceUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300"><ExternalLink className="w-3 h-3" />{t.verifiable}</a>
                  ) : <span>{t.noUrl}</span>}
                  {item.outcome && <span>{t.outcomeLabel}: {item.outcome}</span>}
                  {item.sourceNote && <span>{t.sourceLabel}: {item.sourceNote}</span>}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
