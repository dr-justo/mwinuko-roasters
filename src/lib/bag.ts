import { COFFEES } from "@/content/coffees";

/** How many bags of each coffee, by coffee id. */
export type Bag = Readonly<Record<string, number>>;

/** The most of one coffee a bag will hold. */
export const MAX_EACH = 12;

export function setQuantity(bag: Bag, id: string, quantity: number): Bag {
  if (!COFFEES.some((coffee) => coffee.id === id)) return bag;
  const next = { ...bag };
  const whole = Math.min(MAX_EACH, Math.max(0, Math.floor(quantity)));
  if (whole === 0) delete next[id];
  else next[id] = whole;
  return next;
}

export function add(bag: Bag, id: string, quantity = 1): Bag {
  return setQuantity(bag, id, (bag[id] ?? 0) + quantity);
}

export function count(bag: Bag): number {
  return Object.values(bag).reduce((sum, quantity) => sum + quantity, 0);
}

export type Line = { id: string; name: string; quantity: number; price: number; total: number };

/** The bag as lines, in the order the coffees are listed. */
export function lines(bag: Bag): Line[] {
  return COFFEES.filter((coffee) => bag[coffee.id]).map((coffee) => ({
    id: coffee.id,
    name: coffee.name,
    quantity: bag[coffee.id],
    price: coffee.price,
    total: coffee.price * bag[coffee.id],
  }));
}

export function subtotal(bag: Bag): number {
  return lines(bag).reduce((sum, line) => sum + line.total, 0);
}

/** "KSh 1,450" */
export function shillings(amount: number): string {
  return `KSh ${amount.toLocaleString("en-KE")}`;
}

/** Reads a stored bag, keeping only what a bag may hold. */
export function parse(stored: string | null): Bag {
  if (!stored) return {};
  try {
    const value: unknown = JSON.parse(stored);
    if (typeof value !== "object" || value === null) return {};
    let bag: Bag = {};
    for (const [id, quantity] of Object.entries(value)) {
      if (typeof quantity === "number" && Number.isFinite(quantity)) bag = setQuantity(bag, id, quantity);
    }
    return bag;
  } catch {
    return {};
  }
}
