"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const ring = ringRef.current;
    if (!cursor || !ring) return;

    let mouseX = 0;
    let mouseY = 0;

    const moveCursor = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      gsap.to(cursor, {
        x: mouseX,
        y: mouseY,
        duration: 0.2,
        ease: "power3.out",
      });

      gsap.to(ring, {
        x: mouseX,
        y: mouseY,
        duration: 0.4,
        ease: "power2.out",
      });
    };

    // Hover effects for clickable items
    const handleMouseEnter = () => {
      gsap.to(ring, {
        scale: 1.8,
        backgroundColor: "rgba(168, 85, 247, 0.15)", // purple-400 tint
        borderColor: "#8B5CF6",
        duration: 0.4,
        ease: "power3.out",
      });
      gsap.to(cursor, {
        scale: 0.7,
        backgroundColor: "#8B5CF6",
        duration: 0.3,
      });
    };

    const handleMouseLeave = () => {
      gsap.to(ring, {
        scale: 1,
        backgroundColor: "rgba(255,255,255,0.1)",
        borderColor: "rgba(0,0,0,0.1)",
        duration: 0.4,
        ease: "power3.out",
      });
      gsap.to(cursor, {
        scale: 1,
        backgroundColor: "#111",
        duration: 0.3,
      });
    };

    // Event listeners
    window.addEventListener("mousemove", moveCursor);
    document.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("mouseenter", handleMouseEnter);
      el.addEventListener("mouseleave", handleMouseLeave);
    });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.querySelectorAll("a, button").forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter);
        el.removeEventListener("mouseleave", handleMouseLeave);
      });
    };
  }, []);

  return (
    <>
      {/* Glow ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-[9998] w-10 h-10 rounded-full border border-gray-300/60 bg-white/10 backdrop-blur-[2px] mix-blend-difference pointer-events-none"
        style={{ transform: "translate(-50%, -50%)" }}
      ></div>

      {/* Core cursor */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 z-[9999] w-4 h-4 rounded-full bg-gray-900 shadow-[0_0_12px_rgba(0,0,0,0.4)] mix-blend-difference pointer-events-none"
        style={{ transform: "translate(-50%, -50%)" }}
      ></div>
    </>
  );
}
