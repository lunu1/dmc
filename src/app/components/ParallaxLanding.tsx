'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ParallaxLanding() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const section1Ref = useRef<HTMLDivElement>(null);
  const section2Ref = useRef<HTMLDivElement>(null);
  const section3Ref = useRef<HTMLDivElement>(null);

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [cursorTrail, setCursorTrail] = useState<Array<{ x: number; y: number; id: number }>>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const v = videoRef.current;
      if (!v) return;

        const SCROLL_DISTANCE = '+=600%'; // longer = slower

      const setupTweens = () => {
        const dur = Math.max(v.duration || 1, 1);

        // Scroll-scrub the video timeline 0 -> duration
        gsap.to(v, {
          currentTime: dur,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        });

        // Gentle parallax + micro zoom
        gsap.to(v, {
          yPercent: 15,
          scale: 1.06,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        });
      };

      if (v.readyState >= 1) {
             v.currentTime = 0; // start from 0 for consistent scrubbing
        setupTweens();
      } else {
        v.addEventListener('loadedmetadata', () => {
        v.currentTime = 0;
        setupTweens();
      }, { once: true });;
      }

      // SECTION ANIMATIONS (same feel as your original)
      gsap.fromTo(
        section1Ref.current?.querySelectorAll('.text-line'),
        { opacity: 0, y: 100, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          stagger: 0.3,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section1Ref.current,
            start: 'top 60%',
            end: 'top 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        section2Ref.current?.querySelectorAll('.text-element'),
        { opacity: 0, y: 80, x: -50 },
        {
          opacity: 1,
          y: 0,
          x: 0,
          duration: 1.2,
          stagger: 0.25,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section2Ref.current,
            start: 'top 70%',
            end: 'top 30%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        section3Ref.current?.querySelectorAll('.text-element'),
        { opacity: 0, y: 80, x: 50 },
        {
          opacity: 1,
          y: 0,
          x: 0,
          duration: 1.2,
          stagger: 0.25,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section3Ref.current,
            start: 'top 70%',
            end: 'top 30%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  // Throttled cursor cloud trail (perf-friendly)
  const lastMove = useRef(0);
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    setMousePos({ x: e.clientX, y: e.clientY });

    const now = performance.now();
    if (now - lastMove.current < 40) return;
    lastMove.current = now;

    const newCloud = { x: e.clientX, y: e.clientY, id: now };
    setCursorTrail(prev => [...prev, newCloud]);
    setTimeout(() => {
      setCursorTrail(prev => prev.filter(c => c.id !== newCloud.id));
    }, 2000);
  };

  return (
    <div ref={containerRef} className="relative overflow-hidden" onMouseMove={handleMouseMove}>
      {/* Interactive video background */}
      <div className="fixed inset-0 -z-10">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          poster="/hero-bg.jpg" // optional
          className="w-full h-full object-cover will-change-transform"
        >
          {/* Provide both if possible; replace with your files */}
          <source src="/hero-bg.webm" type="video/webm" />
          <source src="/hero-bg.mp4" type="video/mp4" />
        </video>

        {/* Cloudy fades at edges */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-48 edge-cloud-top" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 edge-cloud-bottom" />
      </div>

      {/* Ambient floating clouds */}
      <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="ambient-cloud"
            style={{
              left: `${(i * 18 + 5) % 100}%`,
              top: `${(i * 25 + 10) % 100}%`,
              animationDelay: `${i * 2.5}s`,
              animationDuration: `${18 + i * 4}s`,
            }}
          />
        ))}
      </div>

      {/* Cursor trail clouds */}
      <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
        {cursorTrail.map(cloud => (
          <div
            key={cloud.id}
            className="cursor-cloud"
            style={{
              left: cloud.x,
              top: cloud.y,
            }}
          />
        ))}
      </div>

      {/* Section 1 */}
      <section ref={section1Ref} className="relative min-h-screen flex items-center justify-center px-8 py-20">
        <div className="max-w-6xl text-center z-20">
          <div className="text-line">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-wide text-teal-800 mb-4">
              DÉCOR N MORE,
            </h1>
          </div>
          <div className="text-line">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-wide text-teal-800 mb-4">
              CREATING HIGH QUALITY
            </h1>
          </div>
          <div className="text-line">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-wide text-teal-800 mb-4">
              INTERIORS THAT
            </h1>
          </div>
          <div className="text-line">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-wide text-teal-800">
              PERFECTLY REFLECT YOUR DREAM
            </h1>
          </div>
        </div>
      </section>

      {/* Section 2 */}
      <section ref={section2Ref} className="relative min-h-screen flex flex-col justify-center px-8 md:px-16 py-20">
        <div className="max-w-7xl mx-auto w-full z-20">
          <div className="text-element mb-12">
            <p className="text-2xl md:text-3xl lg:text-4xl text-teal-700 leading-relaxed max-w-4xl">
              Well-respected interior design company in Dubai, known for crafting elegant, functional, and high-quality
              interiors for homes, offices, retail spaces, and hospitality projects.
            </p>
          </div>

          <div className="text-element mb-16">
            <button className="group px-8 py-4 border-2 border-teal-700 text-teal-700 hover:bg-teal-700 hover:text-white transition-all duration-300 flex items-center gap-3 text-lg">
              WHO WE ARE
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              >
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </button>
          </div>

          <div className="text-element">
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-light text-teal-800">OVER THE YEARS,</h2>
          </div>
          <div className="text-element">
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-light text-teal-800">WE PROVIDE</h2>
          </div>
        </div>
      </section>

      {/* Section 3 */}
      <section ref={section3Ref} className="relative min-h-screen flex flex-col justify-start px-8 md:px-16 py-32">
        <div className="max-w-7xl mx-auto w-full z-20">
          <div className="text-element mb-8">
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-light text-teal-900">INTERIOR DESIGN</h2>
          </div>

          <div className="text-element mb-12">
            <p className="text-2xl md:text-3xl lg:text-4xl text-teal-700 leading-relaxed max-w-4xl">
              With a strong focus on modern trends, premium finishes, and timeless aesthetics, our interior design
              solutions deliver interiors that are stylish, functional, and built to last.
            </p>
          </div>

          <div className="text-element">
            <button className="group px-8 py-4 border-2 border-teal-700 text-teal-700 hover:bg-teal-700 hover:text-white transition-all duration-300 flex items-center gap-3 text-lg">
              KNOW MORE
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              >
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      <style jsx>{`
        /* Cloudy fades at edges for the video */
        .edge-cloud-top {
          background: linear-gradient(
            to bottom,
            rgba(255, 255, 255, 0.85),
            rgba(255, 255, 255, 0.55) 40%,
            rgba(255, 255, 255, 0)
          );
          mask-image: radial-gradient(120% 120% at 50% 0%, #000 40%, transparent 80%);
          -webkit-mask-image: radial-gradient(120% 120% at 50% 0%, #000 40%, transparent 80%);
          filter: blur(8px);
        }
        .edge-cloud-bottom {
          background: linear-gradient(
            to top,
            rgba(255, 255, 255, 0.85),
            rgba(255, 255, 255, 0.55) 40%,
            rgba(255, 255, 255, 0)
          );
          mask-image: radial-gradient(120% 120% at 50% 100%, #000 40%, transparent 80%);
          -webkit-mask-image: radial-gradient(120% 120% at 50% 100%, #000 40%, transparent 80%);
          filter: blur(8px);
        }

        /* Ambient floating blobs */
        .ambient-cloud {
          position: absolute;
          background: radial-gradient(circle, rgba(255, 255, 255, 0.6) 0%, rgba(255, 255, 255, 0.3) 40%, transparent 70%);
          border-radius: 50%;
          width: 200px;
          height: 200px;
          animation: float-ambient linear infinite;
          filter: blur(25px);
        }
        .ambient-cloud::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 70%;
          height: 70%;
          background: radial-gradient(circle, rgba(255, 255, 255, 0.5) 0%, transparent 70%);
          border-radius: 50%;
          filter: blur(15px);
        }
        @keyframes float-ambient {
          0% {
            transform: translate(0, 0) scale(1);
            opacity: 0.6;
          }
          25% {
            transform: translate(40px, -30px) scale(1.15);
            opacity: 0.8;
          }
          50% {
            transform: translate(0, -60px) scale(1);
            opacity: 0.6;
          }
          75% {
            transform: translate(-40px, -30px) scale(0.85);
            opacity: 0.7;
          }
          100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.6;
          }
        }

        /* Cursor cloud puffs */
        .cursor-cloud {
          position: absolute;
          width: 80px;
          height: 80px;
          background: radial-gradient(circle, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0.4) 40%, transparent 70%);
          border-radius: 50%;
          filter: blur(20px);
          transform: translate(-50%, -50%);
          animation: cursor-cloud-fade 2s ease-out forwards;
          pointer-events: none;
        }
        .cursor-cloud::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 60%;
          height: 60%;
          background: radial-gradient(circle, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.5) 50%, transparent 80%);
          border-radius: 50%;
          filter: blur(10px);
        }
        @keyframes cursor-cloud-fade {
          0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.5);
          }
          20% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(1.5);
          }
        }

        @media (max-width: 768px) {
          .ambient-cloud {
            width: 120px;
            height: 120px;
          }
          .cursor-cloud {
            width: 60px;
            height: 60px;
          }
        }
      `}</style>
    </div>
  );
}
