'use client'

import { motion } from 'framer-motion'

interface PageHeroProps {
  label: string
  title: string
  titleItalic?: string
  subtitle?: string
}

export default function PageHero({ label, title, titleItalic, subtitle }: PageHeroProps) {
  return (
    <section className="relative pt-40 pb-24 md:pt-52 md:pb-32 overflow-hidden">
      {/* Background diagonal line accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 right-0 w-[1px] h-full opacity-20"
          style={{ background: 'linear-gradient(to bottom, #b8963e, transparent)' }}
        />
        <div
          className="absolute bottom-0 left-0 w-full h-[1px] opacity-10"
          style={{ background: 'linear-gradient(to right, transparent, #b8963e, transparent)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="label-editorial mb-6"
        >
          {label}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
          className="font-serif font-light text-[#e8e3d8] leading-none mb-6"
          style={{ fontSize: 'clamp(3rem, 8vw, 8rem)' }}
        >
          {title}
          {titleItalic && (
            <>
              <br />
              <em className="text-[#b8963e] not-italic italic">{titleItalic}</em>
            </>
          )}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-[#9a9690] text-lg max-w-2xl leading-relaxed"
          >
            {subtitle}
          </motion.p>
        )}

        {/* Gold line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="mt-10 h-px bg-[#b8963e] w-16 origin-left"
        />
      </div>
    </section>
  )
}
