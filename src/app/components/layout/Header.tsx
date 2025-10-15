"use client"
import { useEffect, useLayoutEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { FaInstagram, FaDribbble, FaBehance } from "react-icons/fa"
import { HiMenuAlt3, HiX } from "react-icons/hi"
import { gsap } from "gsap"
import { IoMailOutline } from "react-icons/io5"

const Header = () => {
  const headerRef = useRef<HTMLElement | null>(null)
  const logoRef = useRef<HTMLDivElement | null>(null)
  const iconsRef = useRef<HTMLDivElement | null>(null)
  const menuRef = useRef<HTMLDivElement | null>(null)
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const [menuOpen, setMenuOpen] = useState(false)
  const [isHeroVisible, setIsHeroVisible] = useState(true)

  // Animate header entrance
  useLayoutEffect(() => {
    gsap.from(headerRef.current, {
      y: -100,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
    })
  }, [])

  // Animate menu open/close
  useLayoutEffect(() => {
    if (!menuRef.current) return

    const tl = gsap.timeline({ defaults: { ease: "power3.inOut" } })
    if (menuOpen) {
      document.body.style.overflow = "hidden"
      tl.to(menuRef.current, {
        opacity: 1,
        duration: 0.5,
        display: "flex",
        pointerEvents: "auto",
      }).fromTo(
        linkRefs.current.filter(Boolean),
        { x: -50, opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.1, duration: 0.6 },
        "-=0.2"
      )
    } else {
      document.body.style.overflow = "auto"
      tl.to(linkRefs.current.filter(Boolean), {
        x: -50,
        opacity: 0,
        duration: 0.3,
        stagger: 0.05,
      }).to(menuRef.current, {
        opacity: 0,
        duration: 0.4,
        display: "none",
        pointerEvents: "none",
      })
    }
    
    return () => {
      document.body.style.overflow = "auto";
    }
  }, [menuOpen])

  // Detect scroll (hero visibility)
  useEffect(() => {
    const handleScroll = () => {
      setIsHeroVisible(window.scrollY < window.innerHeight * 0.8)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Animate logo + icons on scroll
  useEffect(() => {
    if (!logoRef.current || !iconsRef.current) return
    gsap.to([logoRef.current, iconsRef.current], {
      opacity: isHeroVisible ? 0 : 1,
      y: isHeroVisible ? -10 : 0,
      duration: 0.6,
      delay: isHeroVisible ? 0 : 0.2,
      pointerEvents: isHeroVisible ? "none" : "auto",
    })
  }, [isHeroVisible])

  const socialIcons = [
    { id: 1, icon: <FaInstagram />, href: "#" },
    { id: 2, icon: <FaDribbble />, href: "#" },
    { id: 3, icon: <FaBehance />, href: "#" },
    { id: 4, icon: <IoMailOutline />, href: "#" },
  ]

  const menuLinks = [
    "Home",
    "About Us",
    "Services",
  ]

  return (
    <>
      <header
        ref={headerRef}
        // UPDATED: Replaced width-based centering with inset properties for equal spacing.
        className={`fixed top-4 left-4 right-4 z-50 rounded-xl border-b transition-all duration-500 ${
          isHeroVisible 
            ? "bg-transparent backdrop-blur-none border-none" 
            : "bg-white/50 backdrop-blur-md border-white/20"
        }`}
      >
        <div className="mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between h-20">
            {/* Hamburger Icon */}
            <button
              onClick={() => setMenuOpen(true)}
              className={`text-3xl focus:outline-none transition-colors duration-300 ${
                isHeroVisible ? "text-white" : "text-gray-800"
              }`}
              aria-label="Open Menu"
            >
              <HiMenuAlt3 />
            </button>

            {/* Center Logo */}
            <div
              ref={logoRef}
              className="absolute left-1/2 -translate-x-1/2 flex-shrink-0 opacity-0 pointer-events-none"
            >
              <Link href="/">
                <Image
                  src="/images/DNMLogo.png"
                  alt="DNM Logo"
                  width={110}
                  height={40}
                  priority
                  className="object-contain"
                />
              </Link>
            </div>

            {/* Right Icons */}
            <div
              ref={iconsRef}
              className="flex items-center space-x-4 opacity-0 pointer-events-none"
            >
              {socialIcons.map((icon) => (
                <Link
                  key={icon.id}
                  href={icon.href}
                  className="text-gray-800 hover:text-gray-600 text-lg"
                >
                  {icon.icon}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Fullscreen Overlay Menu (No changes needed here) */}
<div
  ref={menuRef}
  className="fixed inset-0 z-[9999] flex overflow-hidden bg-[#0b0b0f] text-white"
>
  {/* Left Side (Links) */}
  <div className="relative w-full md:w-1/2 flex flex-col justify-center items-start px-12 md:px-24 space-y-10 z-20">
    <button
      onClick={() => setMenuOpen(false)}
      className="absolute top-10 right-10 text-gray-300 hover:text-white transition-transform duration-300 hover:rotate-90 text-5xl"
      aria-label="Close Menu"
    >
      <HiX />
    </button>

    {/* Title */}
    <h2 className="text-sm tracking-[0.3em] uppercase text-gray-500 mb-4">
      Navigation
    </h2>

    {menuLinks.map((text, i) => (
      <Link
        key={i}
        href={`/${text.toLowerCase().replace(/\s+/g, "-")}`}
        ref={(el) => {
          if (el) linkRefs.current[i] = el
        }}
        onClick={() => setMenuOpen(false)}
        onMouseEnter={(e) => {
          gsap.to(e.currentTarget.querySelector("span"), {
            letterSpacing: "0.15em",
            duration: 0.4,
            ease: "power3.out",
          })
          gsap.to(".preview-img", {
            clipPath: "circle(100% at 50% 50%)",
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
          })
        }}
        onMouseLeave={(e) => {
          gsap.to(e.currentTarget.querySelector("span"), {
            letterSpacing: "0.05em",
            duration: 0.4,
            ease: "power3.out",
          })
          gsap.to(".preview-img", {
            clipPath: "circle(0% at 50% 50%)",
            opacity: 0,
            duration: 0.6,
            ease: "power3.inOut",
          })
        }}
        className="group relative text-5xl md:text-7xl font-light tracking-wider overflow-hidden"
      >
        <span className="inline-block bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400 group-hover:from-purple-400 group-hover:to-blue-400 transition-all duration-700">
          {text}
        </span>
        <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-gradient-to-r from-purple-500 to-blue-500 group-hover:w-full transition-all duration-700"></span>
      </Link>
    ))}

    {/* Social Icons */}
    <div className="flex space-x-6 text-2xl pt-16 text-gray-400">
      {socialIcons.map((icon) => (
        <Link
          key={icon.id}
          href={icon.href}
          className="hover:text-purple-400 transition-transform duration-300 hover:scale-125"
        >
          {icon.icon}
        </Link>
      ))}
    </div>
  </div>

  {/* Right Side (Animated Visual Preview) */}
  <div className="relative hidden md:flex w-1/2 items-center justify-center overflow-hidden bg-gradient-to-br from-[#1a1a24] via-[#12121a] to-[#0b0b0f]">
    {/* Background Glow */}
    <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute top-0 left-0 w-[50vw] h-[50vw] bg-purple-500/20 rounded-full blur-[160px] animate-pulse-slow"></div>
      <div className="absolute bottom-0 right-0 w-[60vw] h-[60vw] bg-blue-500/20 rounded-full blur-[180px] animate-pulse-slow delay-2000"></div>
    </div>

    {/* Animated Image Preview */}
    <div className="preview-img absolute w-[60%] h-[60%] rounded-3xl overflow-hidden opacity-0 clip-circle transition-all duration-700">
      <Image
        src="/images/DNMLogo.png" // 👈 replace with your actual preview image
        alt="Menu Visual"
        fill
        className="object-cover rounded-3xl scale-110 hover:scale-100 transition-transform duration-700"
      />
    </div>

    {/* Overlay Text */}
    <div className="absolute bottom-20 text-center text-sm tracking-[0.3em] text-gray-500 uppercase">
      DNM Creative Studio
    </div>
  </div>
</div>
    </>
  )
}

export default Header