// Courbes de niveau générées (clin d'œil à la topographie), rendues côté serveur.
function contour(cx: number, cy: number, r: number, seed: number) {
  const n = 64;
  const pts: string[] = [];
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2;
    const rr =
      r *
      (1 +
        0.12 * Math.sin(3 * a + seed) +
        0.06 * Math.sin(5 * a + seed * 1.7) +
        0.03 * Math.cos(7 * a + seed * 0.5));
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a) * 0.78).toFixed(1)}`);
  }
  return `M${pts.join(" L")} Z`;
}

const groups = [
  { cx: 1050, cy: 180, count: 11, step: 34, seed: 1.2 },
  { cx: 180, cy: 620, count: 9, step: 38, seed: 2.6 },
];

export default function TopoPattern({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={className}
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round">
        {groups.flatMap((g, gi) =>
          Array.from({ length: g.count }, (_, i) => (
            <path key={`${gi}-${i}`} d={contour(g.cx, g.cy, 30 + i * g.step, g.seed + i * 0.18)} />
          ))
        )}
      </g>
    </svg>
  );
}
