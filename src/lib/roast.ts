/**
 * An illustrative roast: bean temperature against time for a small drum roaster.
 * It is a drawing of the shape every roast has, not a recipe. The beans go in,
 * the reading falls to a turning point, then climbs ever more slowly.
 */

/** Bean temperatures, in °C, at which the two cracks are heard. */
export const FIRST_CRACK = 196;
export const SECOND_CRACK = 224;

/** The bean temperature at which drying ends and the beans begin to brown. */
export const BROWNING = 165;

/** The roast drawn on the chart, in minutes. */
export const MINUTES = 14;

const CHARGE = 185;
const TURN = { t: 1.25, temp: 92 };
/** The temperature the climb tends toward, and how fast it gets there. */
const CEILING = 262;
const RATE = Math.log((CEILING - TURN.temp) / (CEILING - FIRST_CRACK)) / (8.5 - TURN.t);

/** The earliest and latest moments the beans can be dropped on this chart. */
export const DROP = { min: 8.75, max: 13.75 };

/** Bean temperature in °C, `t` minutes into the roast. */
export function beanTemp(t: number): number {
  if (t <= TURN.t) {
    const x = t / TURN.t;
    return TURN.temp + (CHARGE - TURN.temp) * (1 - x) ** 2;
  }
  return CEILING - (CEILING - TURN.temp) * Math.exp(-RATE * (t - TURN.t));
}

/** Minutes into the roast at which the climbing beans reach `temp`. */
export function timeAt(temp: number): number {
  return TURN.t + Math.log((CEILING - TURN.temp) / (CEILING - temp)) / RATE;
}

export type Phase = { id: "drying" | "browning" | "development"; name: string; from: number; to: number };

/** The three phases of a roast dropped at `drop` minutes. */
export function phases(drop: number): Phase[] {
  const browning = timeAt(BROWNING);
  const crack = timeAt(FIRST_CRACK);
  return [
    { id: "drying", name: "Drying", from: 0, to: browning },
    { id: "browning", name: "Browning", from: browning, to: crack },
    { id: "development", name: "Development", from: crack, to: Math.max(crack, drop) },
  ];
}

/** How far through the range of drops this one is: 0 is the lightest, 1 the darkest. */
export function darkness(drop: number): number {
  const lightest = beanTemp(DROP.min);
  const darkest = beanTemp(DROP.max);
  return clamp((beanTemp(drop) - lightest) / (darkest - lightest));
}

export type Cup = { acidity: number; sweetness: number; body: number; bitterness: number };

/**
 * What the roast does to the cup, each from 0 to 1. Acidity falls as the roast
 * goes on, bitterness rises, body builds and then thins, and sweetness peaks in
 * the middle. The directions are the published ones; the numbers are a sketch.
 */
export function cup(drop: number): Cup {
  const d = darkness(drop);
  return {
    acidity: 0.92 - 0.74 * d,
    sweetness: 0.42 + 0.5 * Math.exp(-(((d - 0.38) / 0.34) ** 2)),
    body: 0.34 + 0.58 * Math.sin(Math.min(d / 0.78, 1.18) * (Math.PI / 2)),
    bitterness: 0.14 + 0.78 * d ** 1.35,
  };
}

/** "9:30" for nine and a half minutes. */
export function clock(minutes: number): string {
  const seconds = Math.round(minutes * 60);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

function clamp(n: number): number {
  return Math.min(1, Math.max(0, n));
}
