"use client";

import { AssessmentInfo, assessmentInfoZh } from "@/lib/assessment-info";
import { assessmentInfoJa } from "@/lib/assessment-info-ja";
import { useI18n, useLang } from "@/lib/i18n";

const zh = {
  label: "方法论与局限",
  show: "展开",
  hide: "收起",
  framework: "理论框架",
  items: "题目构成",
  scoring: "计分方式",
  validity: "效度与解读",
  limitations: "局限",
  references: "参考文献",
  disclaimer: "免责声明",
};

const en: typeof zh = {
  label: "Methodology & Limitations",
  show: "Show",
  hide: "Hide",
  framework: "Framework",
  items: "Items",
  scoring: "Scoring",
  validity: "Validity & interpretation",
  limitations: "Limitations",
  references: "References",
  disclaimer: "Disclaimer",
};

const ja: typeof zh = {
  label: "方法論と限界",
  show: "表示",
  hide: "閉じる",
  framework: "理論的枠組み",
  items: "項目構成",
  scoring: "採点方法",
  validity: "妥当性と解釈",
  limitations: "限界",
  references: "参考文献",
  disclaimer: "免責事項",
};

export default function AssessmentInfoSection({ info }: { info: AssessmentInfo }) {
  const t = useI18n(zh, en, ja);
  const { lang } = useLang();
  const infoZh = assessmentInfoZh[info.key];
  const infoJa = assessmentInfoJa[info.key];
  const zhMode = t === zh;
  const i = lang === "ja" && infoJa ? infoJa : zhMode && infoZh ? infoZh : info;

  return (
    <details className="group mb-10 rounded-xl mq-surface">
      <summary className="cursor-pointer select-none px-6 py-4 text-sm font-semibold text-slate-200 flex items-center justify-between">
        <span>{t.label}</span>
        <span className="text-[10px] text-slate-500 group-open:hidden uppercase tracking-wider">{t.show}</span>
        <span className="text-[10px] text-slate-500 hidden group-open:inline uppercase tracking-wider">{t.hide}</span>
      </summary>
      <div className="px-6 pb-6 space-y-4 text-xs text-slate-400 leading-relaxed">
        <div><p className="text-slate-300 font-medium mb-1">{t.framework}</p><p>{i.framework}</p></div>
        <div><p className="text-slate-300 font-medium mb-1">{t.items}</p><p>{i.items}</p></div>
        <div><p className="text-slate-300 font-medium mb-1">{t.scoring}</p><p>{i.scoring}</p></div>
        <div><p className="text-slate-300 font-medium mb-1">{t.validity}</p><p>{i.validity}</p></div>
        <div><p className="text-slate-300 font-medium mb-1">{t.limitations}</p><ul className="list-disc pl-4 space-y-1">{i.limitations.map((l, idx) => <li key={idx}>{l}</li>)}</ul></div>
        <div><p className="text-slate-300 font-medium mb-1">{t.references}</p><ul className="list-disc pl-4 space-y-1">{i.references.map((r, idx) => <li key={idx}>{r}</li>)}</ul></div>
        <div className="rounded-lg bg-amber-500/10 border border-amber-500/20 p-3 text-amber-400/90">
          <p className="font-medium mb-0.5">{t.disclaimer}</p>
          <p>{i.disclaimer}</p>
        </div>
      </div>
    </details>
  );
}
