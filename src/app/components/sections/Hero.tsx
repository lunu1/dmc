'use client'

import { useRef, useEffect } from "react";
import { registerGSAP } from "@/app/lib/gsap";
import VideoCarousel from "@/app/components/layout/VideoCarousel";

const Hero = () => {

  const heroRef = useRef<HTMLElement | null>(null);

   useEffect(() => {
    const gs = registerGSAP();
    if (!gs || !heroRef.current) return;

    // small parallax: title moves slightly on scroll
    gs.to(heroRef.current.querySelectorAll(".hero-title"), {
      yPercent: -12,
      ease: "none",
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 0.6
      }
    });
  }, []);

    const handleScrollToNext = () => {
    const nextSection = document.getElementById("intro-parallax");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
        <section ref={heroRef} className="relative h-screen w-full overflow-hidden flex items-center">
      <VideoCarousel />
      {/* overlay content */}
      <div className="absolute inset-0 flex flex-col justify-center items-start px-8 md:px-24 z-20">
        <h1 className="hero-title text-3xl md:text-5xl font-heading text-white leading-tight max-w-2xl">
          DÉCOR N MORE — CREATING <br/> HIGH QUALITY INTERIORS THAT PERFECTLY REFLECT YOUR DREAM
        </h1>

        <p className="mt-6 text-white/90 max-w-xl">
          Well-respected interior design company in Dubai, known for crafting elegant, functional and high-quality interiors.
        </p>

        <div className="mt-8 flex gap-4">
          <button onClick={handleScrollToNext} className="bg-white/90 text-brandBlue px-5 py-3 rounded-lg font-semibold shadow">
            Who We Are
          </button>
        </div>
      </div>

      {/* faint gradient overlay to match sample UI */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-white/70 pointer-events-none"></div>
    </section>
  )
}

export default Hero