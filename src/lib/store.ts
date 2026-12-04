"use client";

import { useMemo, useSyncExternalStore } from "react";

import { type Bag, parse } from "@/lib/bag";

const KEY = "mwinuko-bag";
const OPEN = "mwinuko:open-bag";

const listeners = new Set<() => void>();
/** Used when the browser will not give us storage, so the bag still works for the visit. */
let memory = "";

function read(): string {
  try {
    return localStorage.getItem(KEY) ?? "";
  } catch {
    return memory;
  }
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

/** Changes the bag as it stands now, not as it stood when the page was last drawn. */
export function changeBag(change: (bag: Bag) => Bag): void {
  memory = JSON.stringify(change(parse(read())));
  try {
    localStorage.setItem(KEY, memory);
  } catch {
    // Storage is unavailable: the bag lives in memory until the page is closed.
  }
  for (const listener of listeners) listener();
}

/** The bag, kept in the browser. Empty on the server and until the page has loaded. */
export function useBag(): Bag {
  const stored = useSyncExternalStore(subscribe, read, () => "");
  return useMemo(() => parse(stored), [stored]);
}

export function openBag(): void {
  window.dispatchEvent(new Event(OPEN));
}

export function onOpenBag(listener: () => void): () => void {
  window.addEventListener(OPEN, listener);
  return () => window.removeEventListener(OPEN, listener);
}
