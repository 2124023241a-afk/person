export default function QuestionNav({
  items,
  answered,
  onSelect,
}: {
  items: Array<{ id: number; label: string }>;
  answered: Set<number>;
  onSelect: (id: number) => void;
}) {
  return (
    <div className="mq-surface mb-6 rounded-xl p-3">
      <div className="flex flex-wrap justify-center gap-1.5">
        {items.map((item) => {
          const isAnswered = answered.has(item.id);
          return (
            <button
              key={item.id}
              onClick={() => onSelect(item.id)}
              title={item.label}
              className={
                "w-9 h-9 rounded-lg border text-xs font-mono transition-colors " +
                (isAnswered
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                  : "border-navy-700/60 text-slate-500 hover:border-slate-500 hover:text-slate-300")
              }
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
