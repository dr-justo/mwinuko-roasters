import { describe, expect, it } from "vitest";

import {
  beanTemp,
  BROWNING,
  clock,
  cup,
  darkness,
  DROP,
  FIRST_CRACK,
  MINUTES,
  phases,
  SECOND_CRACK,
  timeAt,
} from "@/lib/roast";

describe("the roast curve", () => {
  it("falls to a turning point, then only climbs", () => {
    expect(beanTemp(0)).toBeGreaterThan(beanTemp(1.25));
    for (let t = 1.25; t < MINUTES; t += 0.25) {
      expect(beanTemp(t + 0.25)).toBeGreaterThan(beanTemp(t));
    }
  });

  it("is continuous at the turning point", () => {
    expect(beanTemp(1.25 + 1e-6)).toBeCloseTo(beanTemp(1.25), 2);
  });

  it("reaches the first crack before the second, inside the chart", () => {
    expect(timeAt(FIRST_CRACK)).toBeLessThan(timeAt(SECOND_CRACK));
    expect(timeAt(SECOND_CRACK)).toBeLessThan(MINUTES);
  });

  it("finds the time a temperature is reached", () => {
    for (const temp of [BROWNING, FIRST_CRACK, 210, SECOND_CRACK]) {
      expect(beanTemp(timeAt(temp))).toBeCloseTo(temp, 6);
    }
  });

  it("lets the beans be dropped only after the first crack", () => {
    expect(DROP.min).toBeGreaterThanOrEqual(timeAt(FIRST_CRACK));
    expect(DROP.max).toBeLessThanOrEqual(MINUTES);
  });
});

describe("phases", () => {
  it("run end to end from the start of the roast to the drop", () => {
    const [drying, browning, development] = phases(11);
    expect(drying.from).toBe(0);
    expect(drying.to).toBe(browning.from);
    expect(browning.to).toBe(development.from);
    expect(development.to).toBe(11);
  });

  it("give no development to a roast dropped at the first crack", () => {
    const development = phases(timeAt(FIRST_CRACK))[2];
    expect(development.to).toBe(development.from);
  });
});

describe("the cup", () => {
  it("runs from the lightest drop to the darkest", () => {
    expect(darkness(DROP.min)).toBe(0);
    expect(darkness(DROP.max)).toBe(1);
    expect(darkness(0)).toBe(0);
    expect(darkness(MINUTES)).toBe(1);
  });

  it("loses acidity and gains bitterness as the roast goes on", () => {
    let last = cup(DROP.min);
    for (let drop = DROP.min + 0.25; drop <= DROP.max; drop += 0.25) {
      const next = cup(drop);
      expect(next.acidity).toBeLessThan(last.acidity);
      expect(next.bitterness).toBeGreaterThan(last.bitterness);
      last = next;
    }
  });

  it("keeps every measure between nought and one", () => {
    for (let drop = DROP.min; drop <= DROP.max; drop += 0.25) {
      for (const value of Object.values(cup(drop))) {
        expect(value).toBeGreaterThanOrEqual(0);
        expect(value).toBeLessThanOrEqual(1);
      }
    }
  });

  it("is sweetest in the middle and thins in body at the dark end", () => {
    const middle = (DROP.min + DROP.max) / 2;
    expect(cup(middle).sweetness).toBeGreaterThan(cup(DROP.min).sweetness);
    expect(cup(middle).sweetness).toBeGreaterThan(cup(DROP.max).sweetness);
    expect(cup(DROP.max).body).toBeLessThan(Math.max(...[10, 11, 12, 13].map((drop) => cup(drop).body)));
  });
});

describe("clock", () => {
  it("writes minutes as minutes and seconds", () => {
    expect(clock(9.5)).toBe("9:30");
    expect(clock(10)).toBe("10:00");
    expect(clock(10 + 11 / 12)).toBe("10:55");
    expect(clock(8.999)).toBe("9:00");
  });
});
