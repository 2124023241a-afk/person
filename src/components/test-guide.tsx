import { Info } from "lucide-react";

export default function TestGuide({
  title,
  items,
  note,
}: {
  title: string;
  items: string[];
  note?: string;
}) {
  return (
    <section className="mq-surface mb-6 rounded-2xl p-4">
      <div className="flex items-center gap-2 mb-2">
        <Info className="w-3.5 h-3.5 text-indigo-400" />
        <p className="text-sm font-semibold text-indigo-300">{title}</p>
      </div>
      <ul className="space-y-1.5">
        {items.map((item) => (
          <li key={item} className="text-sm text-slate-400 leading-relaxed">{item}</li>
        ))}
      </ul>
      {note && <p className="text-xs text-slate-500 mt-2">{note}</p>}
    </section>
  );
}
