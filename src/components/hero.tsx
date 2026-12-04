import Image from "next/image";

import { COFFEES } from "@/content/coffees";
import hero from "@/images/hero.jpg";

export function Hero() {
  const heights = COFFEES.map((coffee) => coffee.altitude);
  return (
    <section id="top" className="hero">
      <Image
        className="hero-photo"
        src={hero}
        alt="Coffee bushes heavy with red cherries on a steep hillside at sunrise, mist in the valleys and a mountain beyond"
        placeholder="blur"
        sizes="100vw"
        preload
      />
      <div className="wrap hero-inner">
        <p className="label rise text-[var(--ochre)]">Small-batch coffee roasters</p>
        <h1 className="display hero-title rise mt-5" style={{ "--n": 1 } as React.CSSProperties}>
          Kenyan coffee, told by <em>altitude</em>.
        </h1>
        <p className="hero-lede rise mt-6" style={{ "--n": 2 } as React.CSSProperties}>
          Three coffees from three heights. Follow them from the cherry to the cup, then drag the roast and
          taste what changes.
        </p>
        <div className="rise mt-8 flex flex-wrap gap-3" style={{ "--n": 3 } as React.CSSProperties}>
          <a className="btn" href="#story">
            Follow the cherry
          </a>
          <a className="btn btn-ghost" href="#coffee">
            See the coffees
          </a>
        </div>
        <div className="hero-foot rise" style={{ "--n": 4 } as React.CSSProperties}>
          <dl className="hero-facts num">
            {COFFEES.toReversed().map((coffee) => (
              <div key={coffee.id}>
                <dt className="label">{coffee.name}</dt>
                <dd>{coffee.altitude.toLocaleString("en-KE")} m</dd>
              </div>
            ))}
          </dl>
          <p className="label text-[var(--cream-soft)]">
            {Math.min(...heights).toLocaleString("en-KE")} to {Math.max(...heights).toLocaleString("en-KE")}{" "}
            metres above the sea
          </p>
        </div>
      </div>
    </section>
  );
}
