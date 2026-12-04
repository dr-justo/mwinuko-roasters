import { AddToBag } from "@/components/add-to-bag";
import { BagArt } from "@/components/bag-art";
import { Ref } from "@/components/ref";
import { Slope } from "@/components/slope";
import { COFFEES, WEIGHT } from "@/content/coffees";
import { levelAt } from "@/content/roast";
import { shillings } from "@/lib/bag";
import { beanTemp } from "@/lib/roast";

export function Shop() {
  return (
    <section id="coffee" className="shop on-paper" aria-labelledby="coffee-title">
      <div className="wrap">
        <p className="label text-[var(--cherry)]">The coffees</p>
        <h2 id="coffee-title" className="display section-title mt-4 max-w-[16ch]">
          Three coffees, three <em>heights</em>.
        </h2>
        <p className="mt-6 max-w-[38rem] text-[var(--ink-soft)]">
          The Nairobi Coffee Exchange puts the bright, fruity Kenyan cup down to three things together: high
          altitude, volcanic soil and distinct varieties.
          <Ref to="origin" /> The note tasters reach for most often is blackcurrant.
          <Ref to="flavour" /> We name each coffee for where it stands on the slope: Chini is below, Kati is
          the middle, Juu is above.
        </p>

        <div className="mt-12">
          <Slope />
        </div>

        <ul className="coffees">
          {COFFEES.map((coffee) => (
            <li
              key={coffee.id}
              className="coffee"
              style={{ "--tint": coffee.colours.tint } as React.CSSProperties}
            >
              <div className="coffee-art">
                <BagArt coffee={coffee} />
              </div>
              <div className="coffee-body">
                <div>
                  <p className="label text-[var(--ink-soft)]">
                    {coffee.gloss}, {coffee.altitude.toLocaleString("en-KE")} m
                  </p>
                  <h3 className="coffee-name mt-2">{coffee.name}</h3>
                  <p className="serif mt-3 text-lg italic leading-snug">{coffee.notes.join(", ")}</p>
                </div>
                <p className="text-[0.9375rem] text-[var(--ink-soft)]">{coffee.line}</p>
                <dl className="spec">
                  <dt>Region</dt>
                  <dd>{coffee.region}</dd>
                  <dt>Variety</dt>
                  <dd>{coffee.variety}</dd>
                  <dt>Grade</dt>
                  <dd>{coffee.grade}</dd>
                  <dt>Process</dt>
                  <dd>Washed, sun-dried</dd>
                  <dt>Roast</dt>
                  <dd>{levelAt(beanTemp(coffee.drop)).name}</dd>
                </dl>
                <div className="coffee-buy">
                  <p className="price num">
                    {shillings(coffee.price)}
                    <span className="block font-sans text-xs text-[var(--ink-soft)]">
                      {WEIGHT} g, whole bean
                    </span>
                  </p>
                  <AddToBag id={coffee.id} name={coffee.name} />
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="label-notes">
          <h3 className="label text-[var(--cherry)]">Reading the label</h3>
          <dl>
            <div>
              <dt>Variety</dt>
              <dd>
                SL28 and SL34 each descend from a single tree, selected by the Scott Laboratories in Kenya
                between 1935 and 1939; SL28 was chosen in 1935. Ruiru 11 was released in 1985, bred after
                coffee berry disease took half of the Kenyan crop in 1968, and Batian followed in 2010.
                <Ref to="varieties" />
              </dd>
            </div>
            <div>
              <dt>Grade</dt>
              <dd>
                A grade is a size, not a score. AA beans are the ones a 7.2 mm screen holds back, AB the ones
                a 6.35 mm screen does. PB is peaberry: one round seed where a cherry usually grows two.
                <Ref to="grades" />
              </dd>
            </div>
            <div>
              <dt>Process</dt>
              <dd>
                Washed means the wet method, the way almost all Kenyan coffee is prepared: pulped, fermented,
                washed, then dried in the sun.
                <Ref to="processing" />
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
