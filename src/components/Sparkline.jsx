// Tiny inline chart. The line "draws" itself when its parent .reveal enters view.
export default function Sparkline({ data, width = 120, height = 36, invert = false, className = "" }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width;
    const t = (v - min) / (max - min || 1);
    const y = invert ? 4 + t * (height - 8) : height - 4 - t * (height - 8);
    return [x, y];
  });
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const area = `${d} L${width},${height} L0,${height} Z`;
  const [lx, ly] = pts[pts.length - 1];

  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} className={`overflow-visible ${className}`} aria-hidden>
      <path d={area} className="fill-up/10" />
      <path d={d} pathLength="1" className="spark-line fill-none stroke-up" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={lx} cy={ly} r="2.6" className="fill-up" />
    </svg>
  );
}
