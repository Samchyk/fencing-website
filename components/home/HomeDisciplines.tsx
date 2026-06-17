'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import RevealSection from '@/components/RevealSection'

const disciplines = [
  {
    id: 'florete',
    label: '01',
    name: 'Florete',
    subtitle: 'La precisión del toque',
    description:
      'El arma más técnica de la esgrima. Con una superficie de toque restringida al tronco, el florete exige máxima precisión y un estricto respeto de la convención de ataque y defensa.',
    features: ['Superficie de toque: tronco', 'Derecho de vía', 'Punta flexible', 'Cuerda circular'],
  },
  {
    id: 'espada',
    label: '02',
    name: 'Espada',
    subtitle: 'El duelo total',
    description:
      'En la espada, todo el cuerpo es superficie válida y no existe convención: quien toca primero gana. Esta libertad convierte cada asalto en un cálculo de distancia y oportunidad.',
    features: ['Superficie: cuerpo entero', 'Sin derecho de vía', 'Punta rígida', 'Guardia amplia'],
  },
  {
    id: 'sable',
    label: '03',
    name: 'Sable',
    subtitle: 'La velocidad extrema',
    description:
      'El arma más rápida. El sable admite tanto el golpe de punta como el de corte, con una superficie de toque que abarca la mitad superior del cuerpo. Los asaltos son explosivos e instantáneos.',
    features: ['Superficie: mitad superior', 'Corte y punta válidos', 'Movimientos de corte', 'Velocidad máxima'],
  },
]

export default function HomeDisciplines() {
  const [active, setActive] = useState(0)

  return (
    <section className="py-20 md:py-32 bg-[#0d0c0a] border-y border-[#1c1b18]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <RevealSection>
          <div className="flex items-center gap-6 mb-16">
            <p className="label-editorial">Las tres armas</p>
            <div className="flex-1 h-px bg-[#1c1b18]" />
          </div>
        </RevealSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Selector */}
          <div className="flex flex-col gap-0">
            {disciplines.map((d, i) => (
              <button
                key={d.id}
                onClick={() => setActive(i)}
                className={`group text-left py-8 border-b border-[#1c1b18] transition-all duration-300 ${
                  active === i ? 'border-b-[#b8963e]' : 'hover:border-b-[#3a3836]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`label-editorial mb-2 transition-colors ${active === i ? 'text-[#b8963e]' : 'text-[#5e5c58]'}`}>
                      {d.label}
                    </p>
                    <h3 className={`font-serif font-light transition-colors duration-300 ${active === i ? 'text-[#e8e3d8]' : 'text-[#5e5c58] group-hover:text-[#9a9690]'}`}
                      style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>
                      {d.name}
                    </h3>
                  </div>
                  <div className={`w-8 h-px transition-all duration-500 ${active === i ? 'bg-[#b8963e] w-14' : 'bg-[#3a3836]'}`} />
                </div>
              </button>
            ))}

            <div className="mt-10">
              <Link
                href="/modalidades"
                className="inline-flex items-center gap-3 label-editorial group"
              >
                <span className="text-[#e8e3d8] group-hover:text-[#b8963e] transition-colors">Ver todas las modalidades</span>
                <span className="block w-8 h-px bg-[#b8963e] group-hover:w-14 transition-all duration-500" />
              </Link>
            </div>
          </div>

          {/* Content panel */}
          <div className="relative min-h-[300px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                className="absolute inset-0"
              >
                <p className="text-[#b8963e] font-serif italic text-xl mb-4">
                  {disciplines[active].subtitle}
                </p>
                <p className="text-[#9a9690] leading-relaxed mb-8 text-[1.05rem]">
                  {disciplines[active].description}
                </p>
                <div className="flex flex-col gap-3">
                  {disciplines[active].features.map((f) => (
                    <div key={f} className="flex items-center gap-3">
                      <span className="w-4 h-px bg-[#b8963e] flex-shrink-0" />
                      <span className="text-[#5e5c58] text-sm">{f}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
