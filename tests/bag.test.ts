import { describe, expect, it } from "vitest";

import { COFFEES } from "@/content/coffees";
import { add, count, lines, MAX_EACH, parse, setQuantity, shillings, subtotal } from "@/lib/bag";

const [first, second] = COFFEES;

describe("the bag", () => {
  it("adds a coffee, then adds to it", () => {
    const bag = add(add({}, first.id), first.id, 2);
    expect(bag).toEqual({ [first.id]: 3 });
    expect(count(bag)).toBe(3);
  });

  it("does not change the bag it was given", () => {
    const bag = { [first.id]: 1 };
    add(bag, first.id);
    expect(bag).toEqual({ [first.id]: 1 });
  });

  it("drops a coffee set to nothing", () => {
    expect(setQuantity({ [first.id]: 2 }, first.id, 0)).toEqual({});
    expect(setQuantity({ [first.id]: 2 }, first.id, -3)).toEqual({});
  });

  it("holds no more than the most of each, in whole bags", () => {
    expect(setQuantity({}, first.id, 99)).toEqual({ [first.id]: MAX_EACH });
    expect(setQuantity({}, first.id, 2.9)).toEqual({ [first.id]: 2 });
  });

  it("ignores a coffee that is not sold", () => {
    expect(add({}, "espresso")).toEqual({});
  });

  it("lists lines in the order the coffees are listed, with totals", () => {
    const bag = add(add({}, second.id, 2), first.id);
    expect(lines(bag).map((line) => line.id)).toEqual([first.id, second.id]);
    expect(lines(bag)[1].total).toBe(second.price * 2);
    expect(subtotal(bag)).toBe(first.price + second.price * 2);
  });

  it("writes money in shillings", () => {
    expect(shillings(1450)).toBe("KSh 1,450");
    expect(shillings(0)).toBe("KSh 0");
  });
});

describe("a stored bag", () => {
  it("comes back as it was saved", () => {
    const bag = add(add({}, first.id, 2), second.id);
    expect(parse(JSON.stringify(bag))).toEqual(bag);
  });

  it("is empty when nothing, or nonsense, was stored", () => {
    expect(parse(null)).toEqual({});
    expect(parse("")).toEqual({});
    expect(parse("{not json")).toEqual({});
    expect(parse("[1,2]")).toEqual({});
    expect(parse("null")).toEqual({});
    expect(parse('"chini"')).toEqual({});
  });

  it("keeps only what a bag may hold", () => {
    const stored = JSON.stringify({ [first.id]: 500, espresso: 2, [second.id]: "3", juu: -1 });
    expect(parse(stored)).toEqual({ [first.id]: MAX_EACH });
  });
});
