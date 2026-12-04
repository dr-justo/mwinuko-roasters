import { COFFEES } from "@/content/coffees";

const WIDTH = 1200;
const HEIGHT = 300;
const LOW = 1500;
const HIGH = 2100;
const PAD = { top: 26, bottom: 30 };

const y = (metres: number) => PAD.top + (1 - (metres - LOW) / (HIGH - LOW)) * (HEIGHT - PAD.top - PAD.bottom);

/** Where each coffee sits across the drawing: evenly, in the order the cards are laid out. */
const x = (index: number) => (WIDTH / COFFEES.length) * (index + 0.5);

/** The slope: it passes through each coffee at its altitude and keeps climbing. */
const RIDGE: readonly [number, number][] = [
  [0, 1530],
  [x(0) - 110, 1598],
  [x(0), COFFEES[0].altitude],
  [x(0) + 190, 1722],
  [x(1), COFFEES[1].altitude],
  [x(1) + 200, 1880],
  [x(2), COFFEES[2].altitude],
  [x(2) + 120, 2012],
  [WIDTH, 2050],
];

/** A smooth line through the points (Catmull-Rom, written as cubic Béziers). */
function smooth(points: readonly [number, number][]): string {
  const at = (i: number) => points[Math.min(points.length - 1, Math.max(0, i))];
  let d = `M${points[0][0]} ${points[0][1].toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0]} ${p2[1].toFixed(1)}`;
  }
  return d;
}

/** The three coffees placed on a slope, by the height they grow at. */
export function Slope() {
  const ridge = smooth(RIDGE.map(([px, metres]) => [px, y(metres)]));
  const lines = [1600, 1700, 1800, 1900, 2000];
  return (
    <svg
      className="slope"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      role="img"
      aria-label={`A slope with the three coffees marked: ${COFFEES.map(
        (coffee) => `${coffee.name} at ${coffee.altitude.toLocaleString("en-KE")} metres`,
      ).join(", ")}.`}
    >
      <defs>
        <linearGradient id="slope-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--ink)" stopOpacity="0.14" />
          <stop offset="1" stopColor="var(--ink)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {lines.map((metres) => (
        <g key={metres}>
          <path d={`M0 ${y(metres)}H${WIDTH}`} stroke="var(--ink-faint)" strokeDasharray="2 7" />
          <text x={0} y={y(metres) - 6}>
            {metres.toLocaleString("en-KE")} m
          </text>
        </g>
      ))}
      <path d={`${ridge}V${HEIGHT}H0Z`} fill="url(#slope-fill)" />
      <path d={ridge} fill="none" stroke="var(--ink)" strokeWidth="1.5" />
      {COFFEES.map((coffee, index) => (
        <g key={coffee.id}>
          <path
            d={`M${x(index)} ${y(coffee.altitude)}V${HEIGHT}`}
            stroke="var(--ink)"
            strokeDasharray="1 5"
          />
          <circle
            cx={x(index)}
            cy={y(coffee.altitude)}
            r="9"
            fill="var(--paper)"
            stroke="var(--ink)"
            strokeWidth="1.5"
          />
          <circle cx={x(index)} cy={y(coffee.altitude)} r="4.5" fill={coffee.colours.bag} />
          <text x={x(index)} y={y(coffee.altitude) - 20} textAnchor="middle" className="slope-name">
            {coffee.name}
          </text>
        </g>
      ))}
    </svg>
  );
}
