import { useState } from "react";
import Hero from "../components/Hero.jsx";
import ShippingMarquee from "../components/ShippingMarquee.jsx";
import Collections from "../components/Collections.jsx";
import FeaturedProducts from "../components/FeaturedProducts.jsx";
import FlashSale from "../components/FlashSale.jsx";
import Gallery from "../components/Gallery.jsx";
import About from "../components/About.jsx";
import Journal from "../components/Journal.jsx";
import Faq from "../components/Faq.jsx";

export default function Home() {
  const [activeFilter, setActiveFilter] = useState("new");

  const selectCollection = (filter) => {
    setActiveFilter(filter);
    document
      .getElementById("featured")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main id="main">
      <Hero />
      <ShippingMarquee />
      <Collections onSelect={selectCollection} />
      <FeaturedProducts activeFilter={activeFilter} setActiveFilter={setActiveFilter} />
      <FlashSale />
      <Gallery />
      <About />
      <Journal />
      <Faq />
    </main>
  );
}
