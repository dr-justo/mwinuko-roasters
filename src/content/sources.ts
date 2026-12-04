export type Source = { key: string; author: string; title: string; detail?: string; url: string };

/** Everything the site states about coffee, as opposed to about Mwinuko, comes from one of these. */
export const SOURCES = [
  {
    key: "origin",
    author: "Nairobi Coffee Exchange",
    title: "Kenya coffee origin",
    url: "https://www.nairobicoffeeexchange.co.ke/kenya-coffee-origin",
  },
  {
    key: "harvest",
    author: "J. Mutua, Food and Agriculture Organization",
    title: "Post harvest handling and processing of coffee in African countries",
    detail: "annex 4, country profiles, 2000",
    url: "https://www.fao.org/4/x6939e/X6939e10.htm",
  },
  {
    key: "processing",
    author: "J. Mutua, Food and Agriculture Organization",
    title: "Coffee post harvest handling and processing in Kenya",
    detail: "annex 5 of the same report, 2000",
    url: "https://www.fao.org/4/X6939E/X6939e11.htm",
  },
  {
    key: "grades",
    author: "East African Community",
    title: "EAS 130: Green coffee beans, specification",
    detail: "1999",
    url: "https://law.resource.org/pub/eac/ibr/eas.130.1999.html",
  },
  {
    key: "varieties",
    author: "World Coffee Research",
    title: "Coffee varieties catalog",
    detail: "entries for SL28, SL34, Ruiru 11 and Batian",
    url: "https://varieties.worldcoffeeresearch.org/",
  },
  {
    key: "flavour",
    author: "K. Davids with J. Sarley, Coffee Review",
    title: "Coffees of Kenya 2015: still great, still Kenya",
    url: "https://www.coffeereview.com/kenya-coffees-2015-still-great-still-kenya/",
  },
  {
    key: "roasting",
    author: "Wikipedia",
    title: "Coffee roasting",
    url: "https://en.wikipedia.org/wiki/Coffee_roasting",
  },
  {
    key: "acidity",
    author: "L. Anokye-Bempah and others",
    title: "The effect of roast profiles on the dynamics of titratable acidity during coffee roasting",
    detail: "Scientific Reports, 2024",
    url: "https://www.nature.com/articles/s41598-024-57256-y",
  },
  {
    key: "sensory",
    author: "J. Liang and others",
    title:
      "Sensory analysis of the flavor profile of full immersion hot, room temperature, and cold brewed coffee over time",
    detail: "Scientific Reports, 2024",
    url: "https://www.nature.com/articles/s41598-024-69867-6",
  },
  {
    key: "brewing",
    author: "Specialty Coffee Association",
    title: "Protocols and best practices",
    detail: "as archived on 20 June 2024",
    url: "https://web.archive.org/web/20240620160214/https://sca.coffee/research/protocols-best-practices",
  },
] as const satisfies readonly Source[];

export type SourceKey = (typeof SOURCES)[number]["key"];

/** The number a source is listed under. */
export function sourceNumber(key: SourceKey): number {
  return SOURCES.findIndex((source) => source.key === key) + 1;
}
