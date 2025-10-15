'use client'

import { useEffect, useRef } from "react"
import { gsap } from "gsap/gsap-core"
import Link from "next/link"
import { FaTwitter, FaLinkedin, FaFacebook } from "react-icons/fa"
import Image from "next/image"

const Footer = () => {

  const footerRef = useRef<HTMLDivElement>(null);

useEffect(() => {
    if (footerRef.current) {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { duration: 0.8, ease: "power3.out" },
        });

        tl.from(".footer-logo", { opacity: 0, y: 40 })
          .from(".footer-col", { opacity: 0, y: 40, stagger: 0.2 }, "-=0.4")
          .from(".footer-social", { opacity: 0, y: 20, stagger: 0.15 }, "-=0.3")
          .from(".footer-bottom", { opacity: 0, y: 20 }, "-=0.2");
      }, footerRef);

      return () => ctx.revert();
    }
  }, []);

  return (
      <footer
      ref={footerRef}
      className="bg-white border-t border-gray-200 text-gray-700 pt-12 pb-6 px-8 md:px-20 lg:px-32"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Logo */}
        <div className="footer-logo">
            <Link href="/"><Image src="/images/DNMLogo.png" alt="Logo" width={100} height={100} /></Link>
        </div>

        {/* Empresa */}
        <div className="footer-col">
          <h4 className="font-semibold mb-3">Empresa</h4>
          <ul className="space-y-2">
            <li><Link href="#" className="hover:text-teal-700">Sobre Nosotros</Link></li>
            <li><Link href="#" className="hover:text-teal-700">Soluciones</Link></li>
            <li><Link href="#" className="hover:text-teal-700">Insights</Link></li>
          </ul>
        </div>

        {/* Categorías */}
        <div className="footer-col">
          <h4 className="font-semibold mb-3">Categorías</h4>
          <ul className="space-y-2">
            <li><Link href="#" className="hover:text-teal-700">Contratar Talento</Link></li>
            <li><Link href="#" className="hover:text-teal-700">Desarrollar Talento</Link></li>
            <li><Link href="#" className="hover:text-teal-700">Herramientas de Gamificación</Link></li>
            <li><Link href="#" className="hover:text-teal-700">Competencias Digitales</Link></li>
            <li><Link href="#" className="hover:text-teal-700">Competencias Comerciales</Link></li>
            <li><Link href="#" className="hover:text-teal-700">Liderazgo</Link></li>
          </ul>
        </div>
      </div>

      {/* Social Links */}
      <div className="mt-10 flex gap-6 footer-social">
        <Link href="#"><FaTwitter size={18} /></Link>
        <Link href="#"><FaLinkedin size={18} /></Link>
        <Link href="#"><FaFacebook size={18} /></Link>
      </div>

      {/* Bottom Links */}
      <div className="mt-6 border-t border-gray-200 pt-4 text-sm flex flex-wrap gap-6 footer-bottom">
        <Link href="#" className="hover:text-teal-700">Política de Privacidad</Link>
        <Link href="#" className="hover:text-teal-700">Términos y Condiciones</Link>
        <Link href="#" className="hover:text-teal-700">Código de Conducta</Link>
      </div>
    </footer>
  )
}

export default Footer