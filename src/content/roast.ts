/** The named roast levels and the bean temperature each begins at, in °C, as listed in the "roasting" source. */
export const LEVELS = [
  { name: "Cinnamon", family: "Light", from: 196 },
  { name: "New England", family: "Light", from: 205 },
  { name: "American", family: "Medium", from: 210 },
  { name: "City", family: "Medium", from: 219 },
  { name: "Full City", family: "Medium-dark", from: 225 },
] as const;

export type Level = (typeof LEVELS)[number];

/** The roast level a bean has reached at `temp` °C. */
export function levelAt(temp: number): Level {
  return LEVELS.findLast((level) => temp >= level.from) ?? LEVELS[0];
}

/** What we taste in our own coffees at each level. These are our notes, not measurements. */
export const TASTE: Record<Level["name"], string> = {
  Cinnamon: "Sharp and green at the edges. Lime, raw sugar, a grassy finish. Too soon for most coffees.",
  "New England": "Blackcurrant and lime, clear as tea. The acidity leads and the sweetness follows.",
  American: "Blackcurrant jam, grapefruit, caramel. Fruit and sweetness in balance.",
  City: "Plum, brown sugar, cocoa. Rounder and heavier, with the fruit stepping back.",
  "Full City": "Dark chocolate and toasted nuts. The roast speaks louder than the hill it came from.",
};
