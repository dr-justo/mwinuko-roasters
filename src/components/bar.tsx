"use client";

import { useEffect, useState } from "react";

import { count } from "@/lib/bag";
import { openBag, useBag } from "@/lib/store";

const LINKS = [
  ["#story", "Story"],
  ["#roast", "Roast"],
  ["#coffee", "Coffee"],
  ["#brew", "Brew"],
] as const;

export function Bar() {
  const [solid, setSolid] = useState(false);
  const bags = count(useBag());

  useEffect(() => {
    const check = () => setSolid(window.scrollY > 24);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);

  return (
    <header className="bar" data-solid={solid}>
      <a className="wordmark" href="#top" aria-label="Mwinuko Roasters, back to the top">
        Mwinuko
      </a>
      <nav className="bar-nav" aria-label="Sections">
        {LINKS.map(([href, name]) => (
          <a key={href} href={href}>
            {name}
          </a>
        ))}
      </nav>
      <button type="button" className="bag-button" onClick={openBag} aria-haspopup="dialog">
        Bag
        <span className="bag-count num" data-full={bags > 0}>
          <span className="sr-only">, </span>
          {bags}
          <span className="sr-only">{bags === 1 ? " item" : " items"}</span>
        </span>
      </button>
    </header>
  );
}
