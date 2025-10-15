'use client'

import { useRef, useEffect, useState } from "react"
import { registerGSAP } from "@/app/lib/gsap"
import clsx from "clsx"

const videos = [
    "/videos/CarouselVideo1.mp4",
    "/videos/CarouselVideo2.mp4",
];

const VideoCarousel = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [current, setCurrent] = useState(0);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

    useEffect(() => {
    const gs = registerGSAP();
    if (!gs || !containerRef.current) return;

    // create slideshow timeline for automatic sliding
    const slides = Array.from(containerRef.current.querySelectorAll(".carousel-video"));
    const tl = gs.timeline({ repeat: -1, paused: false });
    slides.forEach((el, i) => {
      // each slide: fade in -> hold -> fade out
      tl.to(el, { autoAlpha: 1, scale: 1.02, duration: 1 }, i * 5);
      tl.to(el, { autoAlpha: 1, duration: 3 }, i * 5 + 1); // hold
      tl.to(el, { autoAlpha: 0, scale: 1, duration: 1 }, i * 5 + 4);
    });
    tlRef.current = tl;

     // update current index for small UI if needed
    const updateIndex = () => {
      const progress = tl.progress();
      const idx = Math.floor(progress * slides.length) % slides.length;
      setCurrent(idx);
    };
    gs.ticker.add(updateIndex);
    return () => {
      tl.kill();
      gs.ticker.remove(updateIndex);
    };
  }, []);

    // Manual navigation (pause timeline and jump)
  const goTo = (index: number) => {
    const gs = registerGSAP();
    if (!tlRef.current || !gs) return;
    tlRef.current.pause();
    // compute time at index
    const durationPer = 5; // matches above
    tlRef.current.time(index * durationPer);
    setCurrent(index);
    // resume after a bit
    setTimeout(() => tlRef.current?.play(), 3500);
  };

  return (
     <div ref={containerRef} className="absolute inset-0 w-full h-full">
      {videos.map((src, i) => (
        <div key={i} className={clsx("carousel-video absolute inset-0 opacity-0 transition-opacity duration-500", i === current && "z-10")} style={{ background: "#000" }}>
          <video
            src={src}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
            // allow the browser to warm up the video frames so GSAP transitions are smooth
            preload="auto"
          />
          {/* subtle overlay for text contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/30 pointer-events-none"></div>
        </div>
      ))}

      {/* tiny pager in bottom-left */}
      <div className="absolute bottom-6 left-6 z-30 flex gap-2">
        {videos.map((_, i) => (
          <button key={i} onClick={() => goTo(i)} className={clsx("w-10 h-2 rounded-full", i === current ? "bg-white" : "bg-white/40")}></button>
        ))}
      </div>
    </div>
  )
}

export default VideoCarousel