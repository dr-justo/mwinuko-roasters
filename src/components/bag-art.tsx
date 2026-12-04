import type { Coffee } from "@/content/coffees";

const f = (n: number) => Math.round(n * 10) / 10;

/** One closed contour line: a circle that wobbles, the same way every time for the same seed. */
function contour(cx: number, cy: number, radius: number, seed: number): string {
  const points: string[] = [];
  for (let i = 0; i < 48; i++) {
    const angle = (i / 48) * Math.PI * 2;
    const wobble =
      1 +
      0.11 * Math.sin(angle * 3 + seed) +
      0.07 * Math.sin(angle * 5 + seed * 2.3) +
      0.04 * Math.cos(angle * 2);
    points.push(
      `${f(cx + Math.cos(angle) * radius * wobble)} ${f(cy + Math.sin(angle) * radius * wobble * 0.82)}`,
    );
  }
  return `M${points.join("L")}Z`;
}

/** A bag of coffee, drawn rather than photographed: its label is a little map of the hill it grew on. */
export function BagArt({ coffee }: { coffee: Coffee }) {
  const { bag, label, ink } = coffee.colours;
  const seed = coffee.altitude / 137;
  const rings = [58, 48, 39, 31, 23, 16, 9];
  return (
    <svg viewBox="0 0 220 300" role="img" aria-label={`A bag of ${coffee.name}`}>
      <path d="M22 34h176l8 244a12 12 0 0 1-12 12H26a12 12 0 0 1-12-12z" fill={bag} />
      <path d="M22 34h176l1.2 30H20.8z" fill="#000" opacity="0.16" />
      <path d="M26 10h168a6 6 0 0 1 6 6v18H20V16a6 6 0 0 1 6-6z" fill={bag} />
      <path d="M20 22h180M20 28h180" stroke="#000" strokeOpacity="0.22" strokeWidth="1.5" />
      <rect x="34" y="84" width="152" height="176" rx="6" fill={label} />
      <g fill="none" stroke={ink} strokeWidth="1.1" opacity="0.55">
        {rings.map((radius, i) => (
          <path key={radius} d={contour(110, 150, radius, seed + i * 0.35)} />
        ))}
      </g>
      <circle cx="110" cy="150" r="2.6" fill={ink} />
      <text
        x="110"
        y="104"
        textAnchor="middle"
        fill={ink}
        style={{ font: "600 8.5px var(--font-sans)", letterSpacing: "0.3em" }}
      >
        MWINUKO ROASTERS
      </text>
      <text
        x="110"
        y="232"
        textAnchor="middle"
        fill={ink}
        style={{ font: "italic 400 30px var(--font-serif)" }}
      >
        {coffee.name}
      </text>
      <text
        x="110"
        y="250"
        textAnchor="middle"
        fill={ink}
        style={{ font: "600 8.5px var(--font-sans)", letterSpacing: "0.22em" }}
      >
        {coffee.altitude.toLocaleString("en-KE")} M
      </text>
    </svg>
  );
}
