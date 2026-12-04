import { describe, expect, it } from "vitest";

import { BREW, RATIO, recipe } from "@/lib/brew";

describe("the brew recipe", () => {
  it("uses 55 grams of coffee to the litre", () => {
    expect(recipe(1000)).toMatchObject({ water: 1000, coffee: 55, low: 50, high: 61, cups: 4 });
    expect(recipe(500)).toMatchObject({ water: 500, coffee: 28, low: 25, high: 30, cups: 2 });
  });

  it("keeps the range a tenth either side of the ratio", () => {
    for (let water = BREW.min; water <= BREW.max; water += BREW.step) {
      const brew = recipe(water);
      const exact = (water / 1000) * RATIO.grams;
      expect(brew.low).toBe(Math.round(exact * 0.9));
      expect(brew.high).toBe(Math.round(exact * 1.1));
      expect(brew.low).toBeLessThanOrEqual(brew.coffee);
      expect(brew.high).toBeGreaterThanOrEqual(brew.coffee);
    }
  });

  it("stays within the brews it works out, in steps", () => {
    expect(recipe(0).water).toBe(BREW.min);
    expect(recipe(5000).water).toBe(BREW.max);
    expect(recipe(430).water).toBe(450);
  });
});
