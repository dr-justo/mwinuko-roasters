"use client";

import { useEffect, useRef, useState } from "react";

import { WEIGHT } from "@/content/coffees";
import { add, count, lines, MAX_EACH, shillings, subtotal } from "@/lib/bag";
import { changeBag, onOpenBag, useBag } from "@/lib/store";

export function BagDrawer() {
  const dialog = useRef<HTMLDialogElement>(null);
  const bag = useBag();
  const [asked, setAsked] = useState(false);
  const items = lines(bag);

  useEffect(
    () =>
      onOpenBag(() => {
        setAsked(false);
        dialog.current?.showModal();
      }),
    [],
  );

  return (
    <dialog
      ref={dialog}
      className="drawer on-paper"
      aria-labelledby="bag-title"
      onClick={(event) => event.target === dialog.current && dialog.current.close()}
    >
      <div className="drawer-inner">
        <div className="drawer-head">
          <h2 id="bag-title" className="serif text-3xl">
            Your bag
          </h2>
          <button
            type="button"
            className="icon-button"
            onClick={() => dialog.current?.close()}
            aria-label="Close the bag"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M3 3l12 12M15 3L3 15" stroke="currentColor" strokeWidth="1.6" fill="none" />
            </svg>
          </button>
        </div>

        <div className="drawer-body">
          {items.length === 0 ? (
            <p className="py-10 text-[var(--ink-soft)]">
              Nothing in it yet. The three coffees are a short scroll away.
            </p>
          ) : (
            <ul>
              {items.map((line) => (
                <li key={line.id} className="line">
                  <div>
                    <p className="serif text-2xl leading-none">{line.name}</p>
                    <p className="mt-1 text-sm text-[var(--ink-soft)]">
                      {WEIGHT} g, whole bean, {shillings(line.price)} each
                    </p>
                  </div>
                  <p className="num text-right font-semibold">{shillings(line.total)}</p>
                  <div className="stepper">
                    <button
                      type="button"
                      onClick={() => changeBag((now) => add(now, line.id, -1))}
                      aria-label={line.quantity === 1 ? `Remove ${line.name}` : `One fewer ${line.name}`}
                    >
                      −
                    </button>
                    <output className="num" aria-label={`${line.quantity} of ${line.name}`}>
                      {line.quantity}
                    </output>
                    <button
                      type="button"
                      onClick={() => changeBag((now) => add(now, line.id, 1))}
                      disabled={line.quantity >= MAX_EACH}
                      aria-label={`One more ${line.name}`}
                    >
                      +
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="drawer-foot">
          {asked ? (
            <div className="notice" role="status">
              <p className="font-semibold">This is as far as it goes.</p>
              <p className="mt-1">
                Mwinuko Roasters is not a real roaster, so there is nothing to buy and nothing has been
                charged. Your bag was kept only in this browser.
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-baseline justify-between">
                <span className="text-[var(--ink-soft)]">
                  {count(bag)} {count(bag) === 1 ? "bag" : "bags"}
                </span>
                <span className="serif num text-3xl">{shillings(subtotal(bag))}</span>
              </div>
              <button
                type="button"
                className="btn mt-4 w-full"
                disabled={items.length === 0}
                onClick={() => setAsked(true)}
              >
                Check out
              </button>
            </>
          )}
        </div>
      </div>
    </dialog>
  );
}
