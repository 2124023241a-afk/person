export default function TestProgress({
  answered,
  total,
  label,
}: {
  answered: number;
  total: number;
  label?: string;
}) {
  const pct = total > 0 ? Math.round((Math.min(answered, total) / total) * 100) : 0;
  return (
    <div className="mq-surface mb-6 rounded-xl p-4">
      <div className="flex items-center justify-between mb-2 text-sm">
        <span className="text-slate-300">{label || "Progress"}</span>
        <span className="font-mono text-slate-200">{Math.min(answered, total)}/{total}</span>
      </div>
      <div className="h-1.5 bg-navy-850/50 rounded-full overflow-hidden">
        <div className="h-full bg-indigo-500 rounded-full transition-all duration-300" style={{ width: pct + "%" }} />
      </div>
    </div>
  );
}
