/**
 * The three coffees. Mwinuko Roasters is not a real roaster, so the lots, their
 * tasting notes and their prices are made up. Everything the site says about
 * how Kenyan coffee is grown, processed and graded is not: see sources.ts.
 */
export type Coffee = {
  id: string;
  name: string;
  /** What the name means in English. */
  gloss: string;
  /** Metres above sea level. */
  altitude: number;
  region: string;
  variety: string;
  grade: string;
  notes: readonly string[];
  /** Minutes into the roast at which it is dropped. */
  drop: number;
  /** Kenyan shillings for a 250 g bag. */
  price: number;
  line: string;
  colours: { bag: string; label: string; ink: string; tint: string };
};

export const WEIGHT = 250;

/** Listed from the lowest lot to the highest, the way the slope is drawn. */
export const COFFEES: readonly Coffee[] = [
  {
    id: "chini",
    name: "Chini",
    gloss: "below",
    altitude: 1650,
    region: "Embu",
    variety: "Ruiru 11 and Batian",
    grade: "PB",
    notes: ["plum", "brown sugar", "cocoa"],
    drop: 12 + 2 / 12,
    price: 1450,
    line: "The lowest lot, round and sweet. Roasted a little further for body.",
    colours: { bag: "#c98f2b", label: "#161a14", ink: "#f1e9d8", tint: "#ecdcb4" },
  },
  {
    id: "kati",
    name: "Kati",
    gloss: "middle",
    altitude: 1800,
    region: "Kirinyaga",
    variety: "SL28 and SL34",
    grade: "AB",
    notes: ["blackcurrant jam", "grapefruit", "caramel"],
    drop: 10 + 11 / 12,
    price: 1650,
    line: "The one we drink every day. Fruit and sweetness in balance.",
    colours: { bag: "#a8321f", label: "#f1e9d8", ink: "#7c2114", tint: "#ecd3c4" },
  },
  {
    id: "juu",
    name: "Juu",
    gloss: "above",
    altitude: 1950,
    region: "Nyeri",
    variety: "SL28",
    grade: "AA",
    notes: ["blackcurrant", "lime", "black tea"],
    drop: 9 + 11 / 12,
    price: 1850,
    line: "The highest lot, and the brightest. Roasted light to keep the fruit.",
    colours: { bag: "#1d3a2a", label: "#f1e9d8", ink: "#1d3a2a", tint: "#cfdccb" },
  },
];
