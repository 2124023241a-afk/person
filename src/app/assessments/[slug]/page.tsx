import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ASSESSMENT_HREFS,
  ASSESSMENT_INFO_EN,
  ASSESSMENT_SLUGS,
  assessmentInfoFor,
} from "@/lib/assessment-catalog";
import { ArrowRight, CheckCircle2, FlaskConical, ShieldCheck } from "lucide-react";

export const dynamicParams = false;

export function generateStaticParams() {
  return ASSESSMENT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const info = ASSESSMENT_INFO_EN[slug];
  if (!info) return {};
  return {
    title: `${info.name} Test - What It Measures and How It Is Scored`,
    description: `${info.subtitle}. ${info.framework}. ${info.items}`,
    alternates: { canonical: `/assessments/${slug}` },
    openGraph: {
      title: `${info.name} - MindQuest`,
      description: `${info.subtitle}. ${info.framework}.`,
    },
  };
}

export default async function AssessmentGuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const en = ASSESSMENT_INFO_EN[slug];
  const zh = assessmentInfoFor(slug, "zh");
  if (!en || !zh) notFound();
  const info = en;
  const href = ASSESSMENT_HREFS[slug] || "/assessments";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `What does the ${info.name} measure?`,
        acceptedAnswer: { "@type": "Answer", text: info.framework },
      },
      {
        "@type": "Question",
        name: "How is it scored?",
        acceptedAnswer: { "@type": "Answer", text: info.scoring },
      },
      {
        "@type": "Question",
        name: "What are the limitations?",
        acceptedAnswer: { "@type": "Answer", text: info.limitations.join(" ") },
      },
    ],
  };

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <header className="sticky top-0 z-10 bg-navy-950/85 backdrop-blur-md border-b border-navy-800/60">
        <div className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md bg-indigo-500 flex items-center justify-center text-[10px] font-bold text-white">MQ</div>
            <span className="text-sm font-medium text-slate-300">MindQuest</span>
          </Link>
          <Link href="/register" className="mq-primary-btn px-3 py-1.5">Start Free</Link>
        </div>
      </header>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main className="max-w-4xl mx-auto px-6 py-10">
        <span className="mq-chip mb-4"><ShieldCheck className="w-3.5 h-3.5" />MindQuest Assessment Guide</span>
        <h1 className="text-3xl font-bold mb-2">{info.name} Test</h1>
        <p className="text-sm text-slate-400 mb-6">{info.subtitle}</p>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
          <div className="mq-surface rounded-xl p-5">
            <FlaskConical className="w-4 h-4 text-indigo-400 mb-2" />
            <h2 className="text-xs font-semibold mb-1">Framework</h2>
            <p className="text-xs text-slate-400 leading-relaxed">{info.framework}</p>
          </div>
          <div className="mq-surface rounded-xl p-5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 mb-2" />
            <h2 className="text-xs font-semibold mb-1">Item construction</h2>
            <p className="text-xs text-slate-400 leading-relaxed">{info.items}</p>
          </div>
          <div className="mq-surface rounded-xl p-5">
            <ShieldCheck className="w-4 h-4 text-cyan-400 mb-2" />
            <h2 className="text-xs font-semibold mb-1">Scoring</h2>
            <p className="text-xs text-slate-400 leading-relaxed">{info.scoring}</p>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-lg font-semibold mb-3">Validity & interpretation</h2>
          <p className="text-sm text-slate-300 leading-relaxed mb-6">{info.validity}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {info.limitations.map((item) => (
              <div key={item} className="rounded-xl border border-amber-500/15 bg-amber-500/5 p-4">
                <p className="text-xs text-slate-300 leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-lg font-semibold mb-3">References</h2>
          <ul className="space-y-2">
            {info.references.map((ref) => (
              <li key={ref} className="text-xs text-slate-400 leading-relaxed">{ref}</li>
            ))}
          </ul>
        </section>

        <p className="text-[10px] text-slate-600 leading-relaxed mb-8">{info.disclaimer}</p>

        <section className="rounded-2xl mq-surface mq-surface-rich mq-accent-glow p-6 md:p-8">
          <h2 className="text-base font-semibold mb-1">Try the {info.name} assessment</h2>
          <p className="text-xs text-slate-400 leading-relaxed max-w-xl mb-5">Free to complete. Your report explains the result and turns it into the next step.</p>
          <div className="flex flex-wrap gap-3">
            <Link href={href} className="mq-primary-btn px-4 py-2 text-xs">{info.name}<ArrowRight className="w-3.5 h-3.5" /></Link>
            <Link href="/report/preview" className="mq-ghost-btn px-4 py-2 text-xs">See a sample report</Link>
          </div>
        </section>
      </main>
    </div>
  );
}
