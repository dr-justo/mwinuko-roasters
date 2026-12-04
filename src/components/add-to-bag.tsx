"use client";

import { add } from "@/lib/bag";
import { changeBag, openBag } from "@/lib/store";

export function AddToBag({ id, name }: { id: string; name: string }) {
  return (
    <button
      type="button"
      className="btn"
      onClick={() => {
        changeBag((bag) => add(bag, id));
        openBag();
      }}
      aria-label={`Add ${name} to the bag`}
    >
      Add to bag
    </button>
  );
}
