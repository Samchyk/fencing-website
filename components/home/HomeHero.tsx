'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

export default function HomeHero() {
  const parallaxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => {
      if (!parallaxRef.current) return
      const scrollY = window.scrollY
      parallaxRef.current.style.transform = `translateY(${scrollY * 0.35}px)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section className="relative h-screen min-h-[700px] overflow-hidden flex items-end">
      {/* Background image with parallax */}
      <div ref={parallaxRef} className="absolute inset-[-10%] z-0">
        <Image
          src="/images/hero-esgrima.png"
          alt="Dos esgrimistas en duelo, imagen cinemática"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Dark overlays */}
        <div className="absolute inset-0 bg-[#080808]/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/80 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 pb-16 md:pb-24">
        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="label-editorial mb-8"
        >
          El arte del combate
        </motion.p>

        {/* Main title */}
        <div className="overflow-hidden mb-4">
          <motion.h1
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.76, 0, 0.24, 1] }}
            className="font-serif font-light text-[#e8e3d8] leading-none"
            style={{ fontSize: 'clamp(4.5rem, 14vw, 15rem)' }}
          >
            Esgrima
          </motion.h1>
        </div>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div className="overflow-hidden">
            <motion.p
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.5, ease: [0.76, 0, 0.24, 1] }}
              className="font-serif italic text-[#b8963e] leading-none"
              style={{ fontSize: 'clamp(2rem, 6vw, 5.5rem)' }}
            >
              Argentina
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="max-w-xs"
          >
            <p className="text-[#9a9690] text-sm leading-relaxed mb-6">
              Precisión, velocidad y disciplina. Un deporte que forja la mente
              tanto como el cuerpo.
            </p>
            <Link
              href="/que-es-la-esgrima"
              className="inline-flex items-center gap-3 label-editorial group"
            >
              <span className="text-[#e8e3d8] group-hover:text-[#b8963e] transition-colors">
                Descubrir
              </span>
              <span className="block w-8 h-px bg-[#b8963e] group-hover:w-14 transition-all duration-500" />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Vertical scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute right-8 top-1/2 -translate-y-1/2 z-10 flex flex-col items-center gap-2"
      >
        <div className="w-px h-16 bg-gradient-to-b from-transparent to-[#b8963e]" />
        <p
          className="label-editorial text-[0.55rem]"
          style={{ writingMode: 'vertical-rl' }}
        >
          desplazar
        </p>
      </motion.div>
    </section>
  )
}
