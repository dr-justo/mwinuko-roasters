# Mwinuko Roasters

A brand site for a Kenyan coffee roaster that does not exist. Three coffees from three heights, followed from the cherry to the cup, with a roast you can drag to see what it does to the taste. Mwinuko is Swahili for elevation.

![The home page: coffee bushes on a misty hillside at sunrise, under the words Kenyan coffee, told by altitude](docs/home.jpg)

The roaster, its coffees, their tasting notes and their prices are made up, and nothing is for sale. What the site says about how Kenyan coffee is grown, washed, dried, graded, roasted and brewed is real, and each statement carries a numbered reference to the source it came from.

## What is in it

- **The story.** Four full-screen chapters, cherry, washing, drying and roast, each built around one number. A chapter holds the screen while you read it, then the next one slides over it.
- **The roast.** A roast curve with a handle. Drag it, or use the slider, and the roast level, the time after first crack and four bars for acidity, sweetness, body and bitterness follow. Three buttons jump to where each coffee is dropped.
- **The coffees.** Three bags drawn in code, placed on a slope by the height they grow at, with a short guide to reading the label: variety, grade and process.
- **A bag.** Add coffees, change quantities, and check out, which is where the site says there is nothing to buy. The bag is kept in the browser and nowhere else.
- **The cup.** A brew guide that works out the coffee for the water you are making.
- **Notes and sources.** What is real, what is not, and the ten sources.

![The roast section: a roast curve with a handle at 10:55, and the roast level and four taste bars beside it](docs/roast.jpg)

## How it is built

**The story** uses no scroll library. The chapters are siblings that each stick to the top of the screen, so a later one covers an earlier one, and a bottom margin gives each its time on screen. A small scroll handler sets two CSS variables per chapter, how far it has arrived and how far it is covered, and the styles do the rest. Without JavaScript the chapters still stack and read.

**The roast curve** is a function, `beanTemp(t)` in `src/lib/roast.ts`: a fall to a turning point, then a climb that slows toward a ceiling, fitted so the first crack lands at 196 °C. The chart, the phases, the roast level and the taste bars are all worked out from the minute the beans are dropped. The crack temperatures and level names are the published ones; the curve and the bars are a sketch, and the page says so.

**The chart is a slider.** The handle can be dragged, but the control underneath is a range input, so it works from the keyboard and reads out the time, temperature and roast level to a screen reader.

**The bag** has no state library. It is a small store over `localStorage`, read with `useSyncExternalStore`, so the header count, the buttons and the drawer agree without a provider, and the page still renders on the server. The drawer is a `<dialog>`.

**The bags and the slope** are SVG drawn from the data. Each label carries contour lines generated from the height the coffee grows at, so no two are alike and none is a picture.

**The photographs** are served by `next/image` as AVIF or WebP at the size of the screen, each with a blurred placeholder. They were made with an image generator and show no real farm, washing station, roastery or person.

**Motion** is switched off for visitors who ask for reduced motion.

## Running it

Requires Node 22.18 or later.

```bash
npm install
npm run dev
```

| Script              | What it does            |
| ------------------- | ----------------------- |
| `npm run dev`       | Development server      |
| `npm run build`     | Production build        |
| `npm test`          | Unit tests (Vitest)     |
| `npm run lint`      | ESLint                  |
| `npm run typecheck` | Route types, then `tsc` |
| `npm run format`    | Prettier                |

The tests check that the roast curve only climbs after its turning point and reaches the cracks in order, that acidity falls and bitterness rises as the roast goes on, that the bag never holds what it should not and survives a bad stored value, that the brew guide keeps to the ratio, and that each coffee lands on a roast level of its own.

## Layout

```
src/lib/          the roast curve, the bag, the brew ratio, the bag store
src/content/      the coffees, the roast levels, the story chapters, the sources
src/components/   the sections, the roast chart, the bag drawer, the drawn bags and slope
src/images/       the photographs
src/app/          the page
tests/            unit tests
```

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Vitest.

## Sources

1. Nairobi Coffee Exchange, [Kenya coffee origin](https://www.nairobicoffeeexchange.co.ke/kenya-coffee-origin)
2. J. Mutua, Food and Agriculture Organization, [Post harvest handling and processing of coffee in African countries](https://www.fao.org/4/x6939e/X6939e10.htm), annex 4, country profiles, 2000
3. J. Mutua, Food and Agriculture Organization, [Coffee post harvest handling and processing in Kenya](https://www.fao.org/4/X6939E/X6939e11.htm), annex 5 of the same report, 2000
4. East African Community, [EAS 130: Green coffee beans, specification](https://law.resource.org/pub/eac/ibr/eas.130.1999.html), 1999
5. World Coffee Research, [Coffee varieties catalog](https://varieties.worldcoffeeresearch.org/), entries for SL28, SL34, Ruiru 11 and Batian
6. K. Davids with J. Sarley, Coffee Review, [Coffees of Kenya 2015: still great, still Kenya](https://www.coffeereview.com/kenya-coffees-2015-still-great-still-kenya/)
7. Wikipedia, [Coffee roasting](https://en.wikipedia.org/wiki/Coffee_roasting)
8. L. Anokye-Bempah and others, [The effect of roast profiles on the dynamics of titratable acidity during coffee roasting](https://www.nature.com/articles/s41598-024-57256-y), Scientific Reports, 2024
9. J. Liang and others, [Sensory analysis of the flavor profile of full immersion hot, room temperature, and cold brewed coffee over time](https://www.nature.com/articles/s41598-024-69867-6), Scientific Reports, 2024
10. Specialty Coffee Association, [Protocols and best practices](https://web.archive.org/web/20240620160214/https://sca.coffee/research/protocols-best-practices), as archived on 20 June 2024

## Licence

The code is under the [MIT Licence](LICENSE).
