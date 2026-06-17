'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const accepted = localStorage.getItem('ae_cookies_accepted')
    if (!accepted) {
      const timer = setTimeout(() => setVisible(true), 1500)
      return () => clearTimeout(timer)
    }
  }, [])

  const accept = () => {
    localStorage.setItem('ae_cookies_accepted', 'true')
    setVisible(false)
  }

  const reject = () => {
    localStorage.setItem('ae_cookies_accepted', 'essential')
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          className="fixed bottom-0 left-0 right-0 z-[9999] bg-[#0d0c0a] border-t border-[#1c1b18]"
          role="dialog"
          aria-label="Aviso de cookies"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-10 py-5 flex flex-col md:flex-row md:items-center gap-5 md:gap-10">
            <p className="text-[#9a9690] text-sm leading-relaxed flex-1">
              Este sitio utiliza cookies estrictamente necesarias para su funcionamiento. Podés aceptar todas las cookies o continuar solo con las esenciales.{' '}
              <Link
                href="/politica-de-cookies"
                className="text-[#b8963e] hover:text-[#d4af6a] transition-colors underline underline-offset-2"
              >
                Política de cookies
              </Link>
            </p>
            <div className="flex items-center gap-4 flex-shrink-0">
              <button
                onClick={reject}
                className="text-[#5e5c58] text-sm hover:text-[#e8e3d8] transition-colors duration-200 label-editorial"
              >
                Solo esenciales
              </button>
              <button
                onClick={accept}
                className="bg-[#b8963e] text-[#080808] text-xs font-semibold tracking-widest uppercase px-5 py-2.5 hover:bg-[#d4af6a] transition-colors duration-200"
              >
                Aceptar
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
