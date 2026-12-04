"use client";

import { useEffect } from "react";

/**
 * Ties the chapters to the scroll: each photograph settles as it arrives and
 * dims as the next one covers it, and the rail marks the chapter on screen.
 * Without it the chapters still stack and read; this only adds the motion.
 */
export function StoryMotion() {
  useEffect(() => {
    const chapters = [...document.querySelectorAll<HTMLElement>("[data-chapter]")];
    const marks = [...document.querySelectorAll<HTMLElement>("[data-rail]")];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      const height = window.innerHeight;
      const tops = chapters.map((chapter) => chapter.getBoundingClientRect().top);
      let current = 0;
      chapters.forEach((chapter, i) => {
        if (tops[i] <= height / 2) current = i;
        if (still.matches) return;
        const seen = Math.min(1, Math.max(0, 1 - tops[i] / height));
        const next = tops[i + 1];
        const covered = next === undefined ? 0 : Math.min(1, Math.max(0, 1 - next / height));
        chapter.style.setProperty("--seen", seen.toFixed(3));
        chapter.style.setProperty("--covered", covered.toFixed(3));
      });
      marks.forEach((mark, i) => (mark.dataset.on = String(i === current)));
    };

    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);

  return null;
}
