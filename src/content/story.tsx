import type { StaticImageData } from "next/image";
import type { ReactNode } from "react";

import { Ref } from "@/components/ref";
import cherry from "@/images/cherry.jpg";
import drying from "@/images/drying.jpg";
import roast from "@/images/roast.jpg";
import washing from "@/images/washing.jpg";
import { FIRST_CRACK } from "@/lib/roast";

export type Chapter = {
  id: string;
  name: string;
  number: string;
  unit: string;
  /** What the number measures. */
  measure: string;
  title: string;
  text: ReactNode;
  photo: StaticImageData;
  alt: string;
  /** Where the subject sits in the photograph, as a CSS object-position. */
  focus: string;
};

export const CHAPTERS: readonly Chapter[] = [
  {
    id: "cherry",
    name: "Cherry",
    number: "2,100",
    unit: "m",
    measure: "Roughly where Kenyan coffee stops climbing",
    title: "Picked red, and only red.",
    text: (
      <>
        Kenya grows its coffee in volcanic soil, from roughly 1,400 metres up to 2,100.
        <Ref to="origin" /> The main harvest runs from October to December,
        <Ref to="harvest" /> and it is done by selective picking: only the ripe cherry comes off the branch,
        which is slow work that takes most of a family.
        <Ref to="processing" />
      </>
    ),
    photo: cherry,
    alt: "Hands picking ripe red coffee cherries from a branch into a woven basket",
    focus: "72% 50%",
  },
  {
    id: "washing",
    name: "Washing",
    number: "12",
    unit: "hours",
    measure: "Soaking in clean water, after it ferments",
    title: "Pulped, fermented, washed clean.",
    text: (
      <>
        A pulper strips the fruit and leaves the bean in its parchment. It ferments for one to four days,
        faster when the weather is warm, then soaks for about 12 hours, which studies in Kenya found improves
        both colour and taste. Last, it is pushed with wooden paddles against a stream of water down a
        concrete channel.
        <Ref to="processing" />
      </>
    ),
    photo: washing,
    alt: "Pale coffee beans in their parchment being pushed along a concrete channel of running water with a wooden paddle",
    focus: "70% 60%",
  },
  {
    id: "drying",
    name: "Drying",
    number: "14",
    unit: "days",
    measure: "On wire mesh tables in the sun, more or less",
    title: "Spread thin, and turned often.",
    text: (
      <>
        Freshly pulped coffee is about 55% water. Drying brings that down to 11%, the level it needs to be
        stored, hulled and roasted. In Kenya most of it dries in the sun, spread on wire mesh tables for about
        14 days and covered whenever it rains.
        <Ref to="processing" />
      </>
    ),
    photo: drying,
    alt: "Long raised drying beds covered in pale coffee, two workers turning it by hand, green hills behind",
    focus: "50% 50%",
  },
  {
    id: "roast",
    name: "Roast",
    number: String(FIRST_CRACK),
    unit: "°C",
    measure: "About when the first crack is heard",
    title: "Roasted until it speaks.",
    text: (
      <>
        A roast has three parts. The beans dry until they turn from green to yellow-brown, then brown until
        they pop: the first crack.
        <Ref to="acidity" /> It comes at about {FIRST_CRACK} °C.
        <Ref to="roasting" /> What follows is called development, and it is where a coffee is made light or
        dark.
        <Ref to="acidity" />
      </>
    ),
    photo: roast,
    alt: "Roasted coffee beans pouring from a drum roaster into a cooling tray, smoke rising",
    focus: "68% 50%",
  },
];
