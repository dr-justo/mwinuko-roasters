"use client";

import { type PointerEvent, useRef, useState } from "react";

import { COFFEES } from "@/content/coffees";
import { levelAt, TASTE } from "@/content/roast";
import { beanTemp, clock, cup, DROP, FIRST_CRACK, MINUTES, phases, SECOND_CRACK, timeAt } from "@/lib/roast";

const WIDTH = 720;
const HEIGHT = 400;
const PAD = { left: 46, right: 18, top: 22, bottom: 38 };
const COOL = 80;
const HOT = 240;

const x = (minutes: number) => PAD.left + (minutes / MINUTES) * (WIDTH - PAD.left - PAD.right);
const y = (temp: number) => PAD.top + (1 - (temp - COOL) / (HOT - COOL)) * (HEIGHT - PAD.top - PAD.bottom);
const floor = y(COOL);

/** The curve between two moments, as SVG path commands. */
function trace(from: number, to: number): string {
  const steps = Math.max(2, Math.ceil((to - from) / 0.1));
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const t = from + ((to - from) * i) / steps;
    d += `${i === 0 ? "M" : "L"}${x(t).toFixed(1)} ${y(beanTemp(t)).toFixed(1)}`;
  }
  return d;
}

const METERS = [
  ["acidity", "Acidity"],
  ["sweetness", "Sweetness"],
  ["body", "Body"],
  ["bitterness", "Bitterness"],
] as const;

const BANDS = { drying: 0.07, browning: 0.13, development: 0.24 };

export function RoastChart() {
  const [drop, setDrop] = useState(COFFEES[1].drop);
  const dragging = useRef(false);

  const temp = beanTemp(drop);
  const level = levelAt(temp);
  const taste = cup(drop);
  const stages = phases(drop);
  const development = drop - timeAt(FIRST_CRACK);
  const summary = `Dropped at ${clock(drop)}, ${Math.round(temp)} degrees: ${level.name} roast`;

  const move = (event: PointerEvent<SVGSVGElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const minutes =
      (((event.clientX - box.left) / box.width) * WIDTH - PAD.left) / (WIDTH - PAD.left - PAD.right);
    const snapped = Math.round(minutes * MINUTES * 12) / 12;
    setDrop(Math.min(DROP.max, Math.max(DROP.min, snapped)));
  };

  return (
    <div className="roast-grid">
      <div>
        <svg
          className="chart"
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          aria-hidden="true"
          onPointerDown={(event) => {
            dragging.current = true;
            event.currentTarget.setPointerCapture(event.pointerId);
            move(event);
          }}
          onPointerMove={(event) => dragging.current && move(event)}
          onPointerUp={() => (dragging.current = false)}
          onPointerCancel={() => (dragging.current = false)}
        >
          {[100, 150, 200].map((line) => (
            <g key={line}>
              <path
                d={`M${PAD.left} ${y(line)}H${WIDTH - PAD.right}`}
                stroke="var(--cream-faint)"
                strokeWidth="1"
              />
              <text x={PAD.left - 10} y={y(line) + 4} textAnchor="end">
                {line}°
              </text>
            </g>
          ))}
          {[0, 2, 4, 6, 8, 10, 12, 14].map((minute) => (
            <text key={minute} x={x(minute)} y={HEIGHT - 12} textAnchor="middle">
              {minute}
            </text>
          ))}
          <text x={WIDTH - PAD.right} y={HEIGHT - 12} textAnchor="end" dx="-22">
            min
          </text>

          {stages.map((stage) => (
            <g key={stage.id}>
              <path
                d={`${trace(stage.from, stage.to)}L${x(stage.to).toFixed(1)} ${floor}L${x(stage.from).toFixed(1)} ${floor}Z`}
                fill="var(--cream)"
                opacity={BANDS[stage.id]}
              />
              {x(stage.to) - x(stage.from) > 112 && (
                <text
                  className="tag"
                  x={(x(stage.from) + x(stage.to)) / 2}
                  y={floor - 12}
                  textAnchor="middle"
                >
                  {stage.name}
                </text>
              )}
            </g>
          ))}

          {[
            { temp: FIRST_CRACK, name: "First crack" },
            { temp: SECOND_CRACK, name: "Second crack" },
          ].map((crack) => (
            <g key={crack.name}>
              <path
                d={`M${PAD.left} ${y(crack.temp)}H${WIDTH - PAD.right}`}
                stroke="var(--ochre)"
                strokeDasharray="3 6"
                opacity="0.8"
              />
              <text className="tag" x={PAD.left + 8} y={y(crack.temp) - 8} style={{ fill: "var(--ochre)" }}>
                {crack.name} {crack.temp}°
              </text>
            </g>
          ))}

          <path
            d={trace(drop, MINUTES)}
            fill="none"
            stroke="var(--cream-faint)"
            strokeWidth="2"
            strokeDasharray="2 6"
          />
          <path
            d={trace(0, drop)}
            fill="none"
            stroke="var(--cream)"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {COFFEES.map((coffee) => (
            <circle
              key={coffee.id}
              cx={x(coffee.drop)}
              cy={y(beanTemp(coffee.drop))}
              r="5"
              fill={coffee.colours.bag}
              stroke="var(--night)"
              strokeWidth="2"
            />
          ))}

          <path d={`M${x(drop)} ${y(temp)}V${floor}`} stroke="var(--cream)" strokeWidth="1" />
          <circle cx={x(drop)} cy={y(temp)} r="15" fill="var(--cream)" opacity="0.16" />
          <circle
            cx={x(drop)}
            cy={y(temp)}
            r="8"
            fill="var(--cream)"
            stroke="var(--night)"
            strokeWidth="2.5"
          />
        </svg>

        <input
          className="slider"
          type="range"
          min={DROP.min}
          max={DROP.max}
          step={1 / 12}
          value={drop}
          onChange={(event) => setDrop(Number(event.target.value))}
          aria-label="When to drop the beans"
          aria-valuetext={summary}
          style={{ "--at": `${((drop - DROP.min) / (DROP.max - DROP.min)) * 100}%` } as React.CSSProperties}
        />

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="label text-[var(--cream-soft)]">Where we drop ours</span>
          <div className="chips">
            {COFFEES.map((coffee) => (
              <button
                key={coffee.id}
                type="button"
                className="chip"
                aria-pressed={Math.abs(drop - coffee.drop) < 0.01}
                onClick={() => setDrop(coffee.drop)}
                style={{ "--dot": coffee.colours.bag } as React.CSSProperties}
              >
                <i aria-hidden="true" />
                {coffee.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="readout">
        <p className="label text-[var(--ochre)]">{level.family} roast</p>
        <p className="roast-name mt-2">{level.name}</p>
        <dl className="num mt-5 grid grid-cols-3 gap-3 text-sm text-[var(--cream-soft)]">
          <div>
            <dt>Dropped at</dt>
            <dd className="serif text-2xl text-cream">{clock(drop)}</dd>
          </div>
          <div>
            <dt>Bean temp</dt>
            <dd className="serif text-2xl text-cream">{Math.round(temp)}°C</dd>
          </div>
          <div>
            <dt>After crack</dt>
            <dd className="serif text-2xl text-cream">{clock(development)}</dd>
          </div>
        </dl>
        <div className="meters mt-7">
          {METERS.map(([key, name]) => (
            <div key={key} className="meter">
              <span>{name}</span>
              <span className="meter-track">
                <span
                  className="meter-fill block"
                  style={{ transform: `scaleX(${taste[key].toFixed(3)})` }}
                />
              </span>
            </div>
          ))}
        </div>
        <p className="serif mt-7 text-xl leading-snug">{TASTE[level.name]}</p>
      </div>
    </div>
  );
}
