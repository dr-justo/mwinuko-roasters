import { Fraunces, Instrument_Sans } from "next/font/google";

/** The voice of the brand: a soft old-style serif, upright and italic. */
export const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

/** Labels, numbers and controls. */
export const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});
