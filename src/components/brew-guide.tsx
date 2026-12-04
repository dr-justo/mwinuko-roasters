"use client";

import { useState } from "react";

import { BREW, recipe, WATER } from "@/lib/brew";

export function BrewGuide() {
  const [water, setWater] = useState(500);
  const brew = recipe(water);
  const summary = `${brew.water} millilitres of water, ${brew.coffee} grams of coffee`;

  return (
    <>
      <label className="label block text-[var(--cream-soft)]" htmlFor="brew-water">
        How much are you making?
      </label>
      <input
        id="brew-water"
        className="slider mt-1"
        type="range"
        min={BREW.min}
        max={BREW.max}
        step={BREW.step}
        value={water}
        onChange={(event) => setWater(Number(event.target.value))}
        aria-valuetext={summary}
        style={{ "--at": `${((water - BREW.min) / (BREW.max - BREW.min)) * 100}%` } as React.CSSProperties}
      />
      <dl className="recipe num mt-3">
        <div>
          <dt className="label text-[var(--cream-soft)]">Water</dt>
          <dd>
            {brew.water}
            <small>ml</small>
          </dd>
        </div>
        <div>
          <dt className="label text-[var(--cream-soft)]">Coffee</dt>
          <dd>
            {brew.coffee}
            <small>g</small>
          </dd>
        </div>
        <div>
          <dt className="label text-[var(--cream-soft)]">Water at</dt>
          <dd>
            {WATER.low}-{WATER.high}
            <small>°C</small>
          </dd>
        </div>
      </dl>
      <p className="mt-3 text-sm text-[var(--cream-soft)]">
        About {brew.cups} {brew.cups === 1 ? "cup" : "cups"} of 250 ml. Anywhere from {brew.low} to{" "}
        {brew.high} g is within the standard.
      </p>
    </>
  );
}
