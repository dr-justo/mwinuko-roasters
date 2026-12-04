/** Grams of coffee to a litre of water, and the range around it, for filter coffee. */
export const RATIO = { grams: 55, tolerance: 0.1 };

/** Water temperature for brewing, in °C. */
export const WATER = { low: 90, high: 96 };

/** The smallest and largest brew the guide works out, in millilitres of water. */
export const BREW = { min: 200, max: 1000, step: 50 };

export type Recipe = { water: number; coffee: number; low: number; high: number; cups: number };

/** The coffee for `water` millilitres, to the gram, with the range the ratio allows. */
export function recipe(water: number): Recipe {
  const ml = Math.min(BREW.max, Math.max(BREW.min, Math.round(water / BREW.step) * BREW.step));
  const coffee = (ml / 1000) * RATIO.grams;
  return {
    water: ml,
    coffee: Math.round(coffee),
    low: Math.round(coffee * (1 - RATIO.tolerance)),
    high: Math.round(coffee * (1 + RATIO.tolerance)),
    cups: Math.round((ml / 250) * 10) / 10,
  };
}
