import { BagDrawer } from "@/components/bag-drawer";
import { Bar } from "@/components/bar";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Brew, Notes, Roast } from "@/components/sections";
import { Shop } from "@/components/shop";
import { Story } from "@/components/story";

export default function Home() {
  return (
    <>
      <Bar />
      <main>
        <Hero />
        <Story />
        <Roast />
        <Shop />
        <Brew />
        <Notes />
      </main>
      <Footer />
      <BagDrawer />
    </>
  );
}
