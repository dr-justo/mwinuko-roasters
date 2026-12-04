import Image from "next/image";

import { BrewGuide } from "@/components/brew-guide";
import { Ref } from "@/components/ref";
import { RoastChart } from "@/components/roast-chart";
import { SOURCES } from "@/content/sources";
import cup from "@/images/cup.jpg";
import { FIRST_CRACK, SECOND_CRACK } from "@/lib/roast";

export function Roast() {
  return (
    <section id="roast" className="roast" aria-labelledby="roast-title">
      <div className="wrap">
        <p className="label text-[var(--ochre)]">The roast</p>
        <h2 id="roast-title" className="display section-title mt-4 max-w-[14ch]">
          Drag the roast. Taste the <em>difference</em>.
        </h2>
        <p className="mt-6 max-w-[40rem] text-[var(--cream-soft)]">
          Every roast draws the same curve. The beans dry, then brown, then crack: first at about{" "}
          {FIRST_CRACK} °C, and again near {SECOND_CRACK} °C if you let them.
          <Ref to="roasting" /> Where you stop decides the cup. Acidity peaks at the first crack and has
          fallen away by the second.
          <Ref to="acidity" /> A light roast tastes sour, citrusy and fruity, and a dark one bitter, smoky and
          roasted.
          <Ref to="sensory" />
        </p>
        <div className="mt-12">
          <RoastChart />
        </div>
        <p className="mt-8 max-w-[40rem] text-sm text-[var(--cream-soft)]">
          The curve and the four bars are a sketch of how a roast behaves, not a recipe or a measurement. The
          crack temperatures and the names of the roast levels are the published ones, and so is the way body
          builds toward the second crack and thins beyond it.
          <Ref to="roasting" /> Sweetness is the least settled of the four.
        </p>
      </div>
    </section>
  );
}

export function Brew() {
  return (
    <section id="brew" className="brew" aria-labelledby="brew-title">
      <Image
        className="brew-photo"
        src={cup}
        alt="A pour-over brewer dripping into a glass server beside a ceramic cup of black coffee, steam rising"
        placeholder="blur"
        sizes="100vw"
      />
      <div className="wrap">
        <div className="brew-card">
          <p className="label text-[var(--ochre)]">The cup</p>
          <h2 id="brew-title" className="display section-title mt-4">
            Then it is <em>yours</em>.
          </h2>
          <p className="mt-6 text-[var(--cream-soft)]">
            The brewing guideline of the Specialty Coffee Association is 55 grams of coffee to a litre of
            water, give or take a tenth, with the water at 93 °C, give or take three, where it meets the
            coffee.
            <Ref to="brewing" /> Tell us how much you are making and we will do the sums.
          </p>
          <div className="mt-8">
            <BrewGuide />
          </div>
          <p className="mt-8 text-sm text-[var(--cream-soft)]">
            The same guideline matches the grind to the time water and coffee spend together: fine for one to
            four minutes, a drip grind for four to six, coarse for six to eight.
            <Ref to="brewing" />
          </p>
        </div>
      </div>
    </section>
  );
}

export function Notes() {
  return (
    <section id="notes" className="notes on-paper" aria-labelledby="notes-title">
      <div className="wrap notes-grid">
        <div>
          <p className="label text-[var(--cherry)]">Notes and sources</p>
          <h2 id="notes-title" className="display mt-4 text-[clamp(2.25rem,4.5vw,3.75rem)]">
            What is real <em>here</em>.
          </h2>
          <div className="mt-6 grid gap-4 text-[var(--ink-soft)]">
            <p>
              Mwinuko Roasters is not a real roaster. The three coffees, their tasting notes and their prices
              are made up, and nothing on this site is for sale.
            </p>
            <p>
              The photographs were made with an image generator. They show no real farm, washing station,
              roastery or person.
            </p>
            <p>
              What the site says about how coffee is grown, washed, dried, graded, roasted and brewed is real,
              and each statement carries a number that leads to its source.
            </p>
          </div>
        </div>
        <ol className="source-list">
          {SOURCES.map((source, i) => (
            <li key={source.key} id={`source-${i + 1}`}>
              <span className="num font-semibold">{i + 1}</span>
              <span>
                {source.author},{" "}
                <a href={source.url} rel="noreferrer">
                  {source.title}
                </a>
                {"detail" in source && source.detail ? `, ${source.detail}` : ""}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
