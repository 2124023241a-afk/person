export interface RadarDatum {
  labelZh: string;
  labelEn?: string;
  value: number;
}

const R = 90;
const CX = 110;
const CY = 110;
const N = 5;

function polar(i: number, value: number): [number, number] {
  const angle = ((-90 + (i * 360) / N) * Math.PI) / 180;
  const r = (value / 100) * R;
  return [CX + r * Math.cos(angle), CY + r * Math.sin(angle)];
}

// Static SVG radar used on the landing page and the sample report preview.
// Server-safe (no client JS) and visually consistent with report charts.
export default function SampleRadar({ data, size = 260, color = "#5e6ad2", lang = "zh", ariaLabel = "MindQuest sample assessment radar chart" }: { data: RadarDatum[]; size?: number; color?: string; lang?: "zh" | "en" | "ja"; ariaLabel?: string }) {
  const ringPoints = (f: number) =>
    Array.from({ length: N }, (_, i) => polar(i, f * 100).map(v => v.toFixed(1)).join(",")).join(" ");
  const valuePoints = data.map((d, i) => polar(i, d.value).map(v => v.toFixed(1)).join(",")).join(" ");

  return (
    <svg width={size} height={size} viewBox="0 0 220 220" role="img" aria-label={ariaLabel}>
      {[0.33, 0.66, 1].map(f => (
        <polygon key={f} points={ringPoints(f)} fill="none" stroke="#24252a" strokeWidth={1} />
      ))}
      {data.map((_, i) => {
        const [x, y] = polar(i, 100);
        return <line key={i} x1={CX} y1={CY} x2={x} y2={y} stroke="#24252a" strokeWidth={1} />;
      })}
      <polygon points={valuePoints} fill={color} fillOpacity={0.22} stroke={color} strokeWidth={2} strokeLinejoin="round" />
      {data.map((d, i) => {
        const [x, y] = polar(i, d.value);
        return <circle key={i} cx={x} cy={y} r={3} fill={color} />;
      })}
      {data.map((d, i) => {
        const [x, y] = polar(i, 104);
        return (
          <text key={i} x={x} y={y} textAnchor="middle" dominantBaseline="middle" fontSize="9.5" fill="#9b9ca1">
            {(lang === "en" || lang === "ja") && d.labelEn ? d.labelEn : d.labelZh}
          </text>
        );
      })}
    </svg>
  );
}
