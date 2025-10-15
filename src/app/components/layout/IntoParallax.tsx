'use client'

import { useEffect, useRef } from "react";
import { registerGSAP } from "@/app/lib/gsap";
import Image from "next/image";

const IntoParallax = () => {
 const root = useRef<HTMLDivElement | null>(null);

 useEffect(() => {
    const gs = registerGSAP();
    if (!gs || !root.current) return;

    const layers = root.current.querySelectorAll<HTMLElement>(".parallax-layer");

    layers.forEach((el, i) => {
      gs.to(el, {
        y: (i + 1) * -30, // different speeds
        ease: "none",
        scrollTrigger: {
          trigger: root.current!,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6
        }
      });
    });
  }, []);


  return (
    <section id="intro-parallax" ref={root} className="relative h-[60vh] md:h-[70vh] flex items-center justify-center bg-softGray overflow-hidden">
      {/* background geometric shapes (use images or CSS shapes) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="parallax-layer w-3/4 max-w-3xl text-center">
          <h2 className="text-brandBlue text-2xl md:text-4xl font-heading leading-tight">OVER THE YEARS, <br/> WE PROVIDE</h2>
        </div>
      </div>

      <div className="absolute inset-0 grid grid-cols-3 gap-6 px-8 md:px-24">
        <Image src="/images/ParallaxBg.jpg" alt="Hero" width={1000} height={1000} className='w-full h-full object-cover' />      
      </div>
    </section>
  )
}

export default IntoParallax