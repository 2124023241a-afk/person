"use client";

interface ReportTocItem {
  id: string;
  label: string;
}

export default function ReportToc({ items }: { items: ReportTocItem[] }) {
  return (
    <nav
      aria-label="Report sections"
      className="no-print hide-scrollbar sticky top-16 z-30 -mx-4 mb-8 border-y border-white/10 bg-navy-950/90 backdrop-blur-xl px-4 py-2.5 overflow-x-auto"
    >
      <div className="flex min-w-max gap-1.5">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth", block: "start" })}
            className="mq-nav-link whitespace-nowrap"
          >
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
