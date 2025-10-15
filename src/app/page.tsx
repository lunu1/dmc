import { Metadata } from "next";
import Hero from "./components/sections/Hero";
import IntoParallax from "./components/layout/IntoParallax";
import ParallaxShowcase from "./components/ParallaxShowcase";
import ParallaxLanding from "./components/ParallaxLanding";
// import PyramidTempleScene from"./components/ParallaxGroup";


export const metadata: Metadata = {
  title: 'DÉCOR N MORE | Interior Design & Fit Out Experts in Dubai',
  description: 'Interior design and fit out company in Dubai with 18+ years of experience creating stylish, functional spaces.',
  openGraph: {
    title: 'Interior Decorators And Designers | Dubai, UAE',
    description: 'Transform any space with DÉCOR N MORE, creating high quality interiors that perfectly reflect your dream.',
  },
};

export default function Home() {
  return (
    <main>
      <Hero />
      {/* <IntoParallax /> */}
      {/* <ParallaxShowcase /> */}
      <ParallaxLanding />
      {/* <PyramidTempleScene /> */}
    </main>
  );
}
