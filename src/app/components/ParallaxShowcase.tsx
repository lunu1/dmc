'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type Panel = {
  id: string;
  title: string;
  subtitle?: string;
  copy?: string;
  img: string;
  bgSpeed?: number;
  copySpeed?: number;
  align?: 'left' | 'center' | 'right';
};

const PANELS: Panel[] = [
  {
    id: 'hero',
    title:
      'DÉCOR N MORE, CREATING\nHIGH QUALITY INTERIORS\nTHAT PERFECTLY REFLECT\nYOUR DREAM',
    subtitle:
      'Well-respected interior design company in Dubai, known for crafting elegant, functional, and high-quality interiors for homes, offices, retail spaces, and hospitality projects.',
    img: '/hero-bg-overscan.webp', // <— use the overscanned file we prepared
    bgSpeed: 15,
    copySpeed: 55,
    align: 'left',
  },
  {
    id: 'interior',
    title: 'INTERIOR DESIGN',
    copy:
      'With a strong focus on modern trends, premium finishes, and timeless aesthetics, our interior design solutions deliver interiors that are stylish, functional, and built to last.',
    img: '/interior.jpg',
    bgSpeed: 20,
    copySpeed: 65,
    align: 'left',
  },
  {
    id: 'design-build',
    title: 'DESIGN AND BUILD',
    copy:
      'Complete turnkey solutions from initial planning and design to construction and final handover.',
    img: '/design-build.jpg',
    bgSpeed: 22,
    copySpeed: 70,
    align: 'left',
  },
];

/* ------------------ Cursor-reactive drifting clouds ------------------ */

function CloudsInteractive() {
  const root = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!root.current) return;

    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray<HTMLDivElement>('.cloud-row');
      const blobs = gsap.utils.toArray<HTMLDivElement>('.cloud-blob');

      // base drift (looping, subtle, alternating direction)
      rows.forEach((row, i) => {
        const dur = gsap.utils.random(45, 80);
        const dir = i % 2 === 0 ? 1 : -1;
        gsap.to(row, {
          xPercent: dir * 100,
          y: i === 1 ? -10 : 0,
          repeat: -1,
          yoyo: true,
          ease: 'none',
          duration: dur,
        });
      });

      // Cursor parallax + fade
      const followers = blobs.map((b, idx) => ({
        el: b,
        // depth factor: closer clouds react more
        depth: idx % 3 === 0 ? 1 : idx % 3 === 1 ? 0.6 : 0.35,
      }));

      let vw = window.innerWidth;
      let vh = window.innerHeight;

      const onResize = () => {
        vw = window.innerWidth;
        vh = window.innerHeight;
      };
      window.addEventListener('resize', onResize);

      // Normalize cursor to [-1..1] from center
      let mx = 0, my = 0;
      const mapOpacity = gsap.utils.mapRange(0, 1.2, 0.18, 0.38); // distance -> opacity
      const clampOpacity = gsap.utils.clamp(0.1, 0.42);

      const move = (e: MouseEvent) => {
        const x = (e.clientX - vw / 2) / (vw / 2);
        const y = (e.clientY - vh / 2) / (vh / 2);
        mx = gsap.utils.clamp(-1, 1, x);
        my = gsap.utils.clamp(-1, 1, y);

        const dist = Math.hypot(mx, my); // 0 center .. ~1.4 corners
        const targetOpacity = clampOpacity(mapOpacity(dist));

        followers.forEach(({ el, depth }) => {
          gsap.to(el, {
            x: mx * 30 * depth,   // max ±30px scaled by depth
            y: my * 18 * depth,
            opacity: targetOpacity * (0.8 + depth * 0.25),
            ease: 'power2.out',
            duration: 0.35,
            overwrite: true,
          });
        });
      };

      window.addEventListener('mousemove', move);

      // When mouse leaves window, softly return clouds to neutral + fade down a bit
      const leave = () => {
        followers.forEach(({ el, depth }) => {
          gsap.to(el, {
            x: 0,
            y: 0,
            opacity: 0.2 * (0.8 + depth * 0.25),
            ease: 'power2.out',
            duration: 0.6,
          });
        });
      };
      window.addEventListener('mouseleave', leave);

      return () => {
        window.removeEventListener('resize', onResize);
        window.removeEventListener('mousemove', move);
        window.removeEventListener('mouseleave', leave);
      };
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={root}
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ filter: 'blur(0.5px)' }} // tiny blur to make them soft
    >
      {/* row 1 */}
      <div className="cloud-row absolute top-[6%] left-[-25%] flex gap-24">
        <CloudBlob className="cloud-blob" w={480} h={270} baseOpacity={0.25} />
        <CloudBlob className="cloud-blob" w={420} h={240} baseOpacity={0.2} />
        <CloudBlob className="cloud-blob" w={560} h={300} baseOpacity={0.18} />
      </div>
      {/* row 2 */}
      <div className="cloud-row absolute top-1/3 left-[-30%] flex gap-28">
        <CloudBlob className="cloud-blob" w={560} h={320} baseOpacity={0.22} />
        <CloudBlob className="cloud-blob" w={460} h={260} baseOpacity={0.18} />
      </div>
      {/* row 3 */}
      <div className="cloud-row absolute bottom-[8%] left-[-25%] flex gap-24">
        <CloudBlob className="cloud-blob" w={500} h={290} baseOpacity={0.2} />
        <CloudBlob className="cloud-blob" w={420} h={250} baseOpacity={0.18} />
      </div>
    </div>
  );
}

function CloudBlob({
  w,
  h,
  baseOpacity = 0.22,
  className = '',
}: {
  w: number;
  h: number;
  baseOpacity?: number;
  className?: string;
}) {
  return (
    <div
      className={className}
      style={{
        width: w,
        height: h,
        opacity: baseOpacity,
        // soft layered radial gradients give us a nice volumetric cloud
        background:
          'radial-gradient(60% 60% at 35% 50%, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.55) 30%, rgba(255,255,255,0) 70%), ' +
          'radial-gradient(58% 62% at 65% 55%, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0.5) 35%, rgba(255,255,255,0) 72%), ' +
          'radial-gradient(70% 70% at 50% 45%, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0) 70%)',
        filter: 'drop-shadow(0 8px 20px rgba(0,0,0,0.08))',
        borderRadius: 9999,
      }}
    />
  );
}

/* ------------------ Main Parallax Component ------------------ */

export default function ParallaxShowcase() {
  const root = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Lenis smooth scrolling
    const lenis = new Lenis({ smoothWheel: true, smoothTouch: false, lerp: 0.1 });
    const raf = (t: number) => { lenis.raf(t); requestAnimationFrame(raf); };
    const rafId = requestAnimationFrame(raf);

    // GSAP parallax setup
    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>('.parallax-section');
      sections.forEach((section) => {
        const bg = section.querySelector<HTMLElement>('.parallax-bg');
        const copy = section.querySelector<HTMLElement>('.parallax-copy');
        const bgSpeed = Number(section.dataset.bgspeed ?? 20);
        const copySpeed = Number(section.dataset.copyspeed ?? 60);

        // Pin for that video-like glide
        ScrollTrigger.create({
          trigger: section,
          start: 'top top',
          end: '+=140%',
          pin: true,
          pinSpacing: true,
          scrub: true,
        });

        if (bg) {
          gsap.fromTo(
            bg,
            { yPercent: 0, scale: 1.06 }, // overscan + tiny scale
            {
              yPercent: -bgSpeed,
              ease: 'none',
              scrollTrigger: { trigger: section, start: 'top top', end: '+=140%', scrub: true },
            }
          );
        }

        if (copy) {
          gsap.fromTo(
            copy,
            { yPercent: 20, opacity: 0 },
            {
              yPercent: -copySpeed,
              opacity: 1,
              ease: 'none',
              scrollTrigger: { trigger: section, start: 'top 70%', end: '+=140%', scrub: true },
            }
          );
        }
      });
    }, root);

    return () => { ctx.revert(); cancelAnimationFrame(rafId); lenis.destroy(); };
  }, []);

  return (
    <div ref={root} className="relative w-full">
      {PANELS.map((p, idx) => (
        <section
          key={p.id}
          className="parallax-section relative min-h-[120svh] w-full overflow-hidden mt-[-1px]"
          data-bgspeed={p.bgSpeed}
          data-copyspeed={p.copySpeed}
        >
          {/* Overscanned background so parallax never exposes edges */}
          <div className="parallax-bg absolute left-0 right-0 -top-[18vh] -bottom-[18vh] z-0 will-change-transform">
            <Image
              src={p.img}
              alt=""
              fill
              priority={idx === 0}
              sizes="100vw"
              className="object-cover"
            />
            {idx === 0 && <CloudsInteractive />} {/* cursor-reactive clouds only on hero */}
          </div>

          {/* Foreground content */}
          <div
            className={[
              'parallax-copy relative z-[3] mx-auto max-w-5xl px-6',
              p.align === 'center'
                ? 'text-center'
                : p.align === 'right'
                ? 'ml-auto text-right'
                : 'mr-auto',
              'pt-[24svh]',
            ].join(' ')}
          >
            <h1 className="whitespace-pre-line text-4xl leading-tight tracking-tight text-[#0a4455] sm:text-5xl md:text-6xl lg:text-7xl">
              {p.title}
            </h1>

            {p.subtitle && (
              <p className="mt-6 max-w-3xl text-lg leading-7 text-slate-700/90">{p.subtitle}</p>
            )}
            {p.copy && (
              <p className="mt-6 max-w-3xl text-xl leading-8 text-slate-700/90">{p.copy}</p>
            )}

            {idx > 0 && (
              <div className="mt-8 inline-flex items-center gap-3">
                <span className="text-sm tracking-[0.3em] text-slate-700/80">KNOW MORE</span>
                <span className="grid h-9 w-9 place-items-center rounded border border-slate-400/60">
                  ↗
                </span>
              </div>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
