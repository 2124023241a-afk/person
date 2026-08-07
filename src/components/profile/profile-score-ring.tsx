export default function ProfileScoreRing({
  value,
  color,
  size = 96,
}: {
  value: number | null;
  color: string;
  size?: number;
}) {
  const pct = Math.max(0, Math.min(100, value ?? 0));
  const ring = `conic-gradient(from 220deg, ${color} 0%, #22d3ee ${(pct * 0.36).toFixed(1)}%, #34d399 ${(pct * 0.64).toFixed(1)}%, ${color} ${pct}%, rgba(148, 163, 184, 0.12) ${pct}%)`;
  return (
    <div
      className="relative rounded-full shrink-0"
      style={{ width: size, height: size, background: ring }}
    >
      <div className="absolute rounded-full bg-navy-950 flex flex-col items-center justify-center" style={{ inset: 6 }}>
        <span className="text-3xl font-bold leading-none">{value ?? "—"}</span>
        <span className="text-[10px] text-slate-500 mt-1">/100</span>
      </div>
    </div>
  );
}
