'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { href: '/que-es-la-esgrima', label: 'Qué es' },
  { href: '/modalidades', label: 'Modalidades' },
  { href: '/tecnicas-y-entrenamiento', label: 'Técnicas' },
  { href: '/historia', label: 'Historia' },
  { href: '/reglas', label: 'Reglas' },
  { href: '/equipamiento', label: 'Equipamiento' },
  { href: '/curiosidades', label: 'Curiosidades' },
  { href: '/guia-principiantes', label: 'Principiantes' },
  { href: '/estrategia', label: 'Estrategia' },
  { href: '/blog', label: 'Blog' },
  { href: '/nosotros', label: 'Nosotros' },
]

export default function Header() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#080808]/95 backdrop-blur-sm border-b border-[#1c1b18]'
            : 'bg-transparent'
        }`}
      >
        <div className="flex items-center justify-between px-6 md:px-10 py-5">
          {/* Wordmark */}
          <Link href="/" className="flex flex-col leading-none group">
            <span className="font-serif text-[1.05rem] italic text-[#e8e3d8] tracking-wide group-hover:text-[#b8963e] transition-colors duration-300">
              Argentina
            </span>
            <span className="font-serif text-[1.6rem] font-light text-[#b8963e] leading-none tracking-widest uppercase">
              Esgrima
            </span>
          </Link>

          {/* Desktop nav — only show some key links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.slice(0, 5).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`label-editorial transition-colors duration-200 hover:text-[#d4af6a] ${
                  pathname === link.href ? 'text-[#b8963e]' : 'text-[#5e5c58]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Menu toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex flex-col gap-[5px] group cursor-pointer"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            <span
              className={`block h-px w-6 bg-[#e8e3d8] transition-all duration-300 origin-center ${
                menuOpen ? 'rotate-45 translate-y-[7px]' : ''
              }`}
            />
            <span
              className={`block h-px w-4 bg-[#b8963e] transition-all duration-300 ${
                menuOpen ? 'opacity-0 w-0' : ''
              }`}
            />
            <span
              className={`block h-px w-6 bg-[#e8e3d8] transition-all duration-300 origin-center ${
                menuOpen ? '-rotate-45 -translate-y-[7px]' : ''
              }`}
            />
          </button>
        </div>
      </header>

      {/* Full-screen menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 bg-[#080808] flex flex-col"
          >
            {/* Decorative line */}
            <div className="absolute top-0 left-0 w-full h-px bg-[#b8963e]/20" />

            <div className="flex flex-col justify-center h-full px-8 md:px-16 pt-24 pb-12">
              <p className="label-editorial mb-10">Navegación</p>
              <nav className="flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i + 0.15, duration: 0.4 }}
                  >
                    <Link
                      href={link.href}
                      className={`font-serif text-[2.2rem] md:text-[3.5rem] font-light leading-tight hover:text-[#b8963e] transition-colors duration-200 block group ${
                        pathname === link.href
                          ? 'text-[#b8963e]'
                          : 'text-[#e8e3d8]'
                      }`}
                    >
                      <span className="group-hover:translate-x-2 inline-block transition-transform duration-200">
                        {link.label}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="mt-auto pt-12 border-t border-[#1c1b18]">
                <p className="text-[#5e5c58] text-sm">
                  info@argentinaesgrima.com
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
