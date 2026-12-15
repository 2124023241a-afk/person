import type { ReactNode } from "react";
import AppHeader from "@/components/app-header";
import { CheckCircle2 } from "lucide-react";

export default function AuthShell({
  title,
  subtitle,
  points,
  children,
}: {
  title: string;
  subtitle: string;
  points: string[];
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[var(--mq-bg)] text-[var(--mq-text)]">
      <AppHeader />
      <main className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_430px] lg:items-center lg:gap-16 lg:py-20">
        <section className="hidden lg:block">
          <p className="mq-eyebrow">MindQuest</p>
          <h1 className="mq-display mt-4 max-w-2xl text-5xl leading-[1.08] text-[var(--mq-text)]">{title}</h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-[var(--mq-muted)]">{subtitle}</p>
          <ul className="mt-9 space-y-4 border-t border-[var(--mq-border)] pt-6">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm leading-6 text-[var(--mq-muted)]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--mq-primary)]" />
                {point}
              </li>
            ))}
          </ul>
        </section>
        <section className="mx-auto w-full max-w-md lg:mx-0">{children}</section>
      </main>
    </div>
  );
}
