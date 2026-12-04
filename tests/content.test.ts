import { describe, expect, it } from "vitest";

import { COFFEES } from "@/content/coffees";
import { levelAt, LEVELS, TASTE } from "@/content/roast";
import { sourceNumber, SOURCES } from "@/content/sources";
import { beanTemp, DROP, FIRST_CRACK, SECOND_CRACK } from "@/lib/roast";

describe("the coffees", () => {
  it("are listed from the lowest to the highest, each with its own id", () => {
    const heights = COFFEES.map((coffee) => coffee.altitude);
    expect(heights).toEqual([...heights].sort((a, b) => a - b));
    expect(new Set(COFFEES.map((coffee) => coffee.id)).size).toBe(COFFEES.length);
  });

  it("grow within the heights Kenyan coffee is grown at", () => {
    for (const coffee of COFFEES) {
      expect(coffee.altitude).toBeGreaterThanOrEqual(1400);
      expect(coffee.altitude).toBeLessThanOrEqual(2100);
    }
  });

  it("are dropped where the chart lets the beans be dropped, the highest lot first", () => {
    const drops = COFFEES.map((coffee) => coffee.drop);
    for (const drop of drops) {
      expect(drop).toBeGreaterThanOrEqual(DROP.min);
      expect(drop).toBeLessThanOrEqual(DROP.max);
    }
    expect(drops).toEqual([...drops].sort((a, b) => b - a));
  });

  it("each land on a roast level of their own, whose note leads with theirs", () => {
    const levels = COFFEES.map((coffee) => levelAt(beanTemp(coffee.drop)).name);
    expect(new Set(levels).size).toBe(COFFEES.length);
    COFFEES.forEach((coffee, i) => {
      expect(TASTE[levels[i]].toLowerCase()).toContain(coffee.notes[0]);
    });
  });
});

describe("roast levels", () => {
  it("begin at the first crack and rise from there", () => {
    expect(LEVELS[0].from).toBe(FIRST_CRACK);
    const starts = LEVELS.map((level) => level.from);
    expect(starts).toEqual([...starts].sort((a, b) => a - b));
  });

  it("name the level a temperature has reached", () => {
    expect(levelAt(FIRST_CRACK).name).toBe("Cinnamon");
    expect(levelAt(209.9).name).toBe("New England");
    expect(levelAt(210).name).toBe("American");
    expect(levelAt(SECOND_CRACK + 5).name).toBe("Full City");
    expect(levelAt(150).name).toBe("Cinnamon");
  });

  it("have a tasting note each", () => {
    for (const level of LEVELS) expect(TASTE[level.name]).toBeTruthy();
  });
});

describe("the sources", () => {
  it("each have their own key and a secure link", () => {
    expect(new Set(SOURCES.map((source) => source.key)).size).toBe(SOURCES.length);
    for (const source of SOURCES) {
      expect(source.url).toMatch(/^https:\/\//);
      expect(source.author).toBeTruthy();
      expect(source.title).toBeTruthy();
    }
  });

  it("are numbered in the order they are listed", () => {
    SOURCES.forEach((source, i) => expect(sourceNumber(source.key)).toBe(i + 1));
  });
});
