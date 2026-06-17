import type { Metadata } from 'next'
import Image from 'next/image'
import PageLayout from '@/components/PageLayout'
import PageHero from '@/components/PageHero'
import RevealSection from '@/components/RevealSection'

export const metadata: Metadata = {
  title: 'Modalidades',
  description:
    'Las tres armas de la esgrima olímpica: florete, espada y sable. Sus reglas, filosofías y características.',
}

const weapons = [
  {
    id: 'florete',
    number: '01',
    name: 'Florete',
    subtitle: 'La precisión del toque restringido',
    description: `El florete es el arma de iniciación por excelencia en la mayoría de las escuelas de esgrima. Su característica más distintiva es la superficie de toque restringida al tronco —excluyendo brazos, piernas y cabeza— combinada con el sistema de convención que establece quién tiene el derecho de atacar en cada momento.`,
    characteristics: [
      'Superficie de toque: tronco (frente y espalda)',
      'Sistema de convención (derecho de vía)',
      'Punta de contacto con resorte de 500g',
      'Peso máximo del arma: 500g',
      'Hoja flexible en acero',
      'Cuerda pequeña y circular',
    ],
    philosophy: 'El florete enseña la esgrima de la oportunidad: atacar en el momento correcto, con la preparación adecuada, en la línea justa. Cada toque debe ser argumentado técnicamente.',
  },
  {
    id: 'espada',
    number: '02',
    name: 'Espada',
    subtitle: 'El duelo sin convención',
    description: `La espada es el arma más cercana al duelo histórico. No existe convención: todo el cuerpo —desde la punta del pie hasta la parte superior de la cabeza— es superficie válida, y no hay prioridad de ataque. El punto va para quien toca primero; si ambos tocan simultáneamente en menos de 25 milisegundos, ambos reciben el punto.`,
    characteristics: [
      'Superficie de toque: cuerpo entero',
      'Sin sistema de convención',
      'Doble toque válido (simultaneidad)',
      'Peso máximo del arma: 770g',
      'Hoja más rígida que el florete',
      'Cuerda amplia tipo cazoleta',
    ],
    philosophy: 'La espada es el arma del realismo: nadie tiene derecho al ataque, solo la oportunidad de la distancia y el tiempo. Genera un combate de mayor cálculo y paciencia.',
  },
  {
    id: 'sable',
    number: '03',
    name: 'Sable',
    subtitle: 'La velocidad y el corte',
    description: `El sable es el arma más rápida y explosiva de la esgrima moderna. A diferencia del florete y la espada, admite tanto el golpe de punta como el de corte —con el filo y el contrafilo de la hoja. La superficie de toque cubre la mitad superior del cuerpo: tronco, brazos y cabeza.`,
    characteristics: [
      'Superficie de toque: mitad superior',
      'Corte y punta válidos',
      'Sistema de convención con matices propios',
      'Peso máximo del arma: 500g',
      'Hoja en V característica',
      'Cuerda con protección de la mano',
    ],
    philosophy: 'El sable es el arma de la explosividad. Los asaltos son instantáneos, las preparaciones brevísimas. La velocidad de reacción y la agresividad controlada son determinantes.',
  },
]

export default function ModalidadesPage() {
  return (
    <PageLayout>
      <PageHero
        label="Las armas"
        title="Tres modalidades,"
        titleItalic="una sola disciplina"
        subtitle="El florete, la espada y el sable son tres mundos distintos dentro de un mismo deporte. Cada arma tiene su filosofía, su técnica y su carácter."
      />

      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-32">
        <div className="flex flex-col gap-32">
          {weapons.map((weapon, i) => (
            <RevealSection key={weapon.id} delay={0.1}>
              <article className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 ${i % 2 === 1 ? 'lg:direction-rtl' : ''}`}>
                {/* Number */}
                <div className="lg:col-span-1 flex lg:flex-col items-start gap-4">
                  <p className="label-editorial">{weapon.number}</p>
                </div>

                {/* Content */}
                <div className="lg:col-span-7">
                  <p className="font-serif italic text-[#b8963e] text-xl mb-3">{weapon.subtitle}</p>
                  <h2 className="font-serif font-light text-[#e8e3d8] mb-6 leading-none"
                    style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)' }}>
                    {weapon.name}
                  </h2>
                  <div className="prose-esgrima">
                    <p>{weapon.description}</p>
                  </div>
                  <div className="mt-8 p-6 border-l-2 border-[#b8963e] bg-[#0d0c0a]">
                    <p className="label-editorial mb-3">Filosofía</p>
                    <p className="font-serif italic text-[#e8e3d8] text-lg leading-relaxed">
                      &ldquo;{weapon.philosophy}&rdquo;
                    </p>
                  </div>
                </div>

                {/* Characteristics */}
                <div className="lg:col-span-4">
                  <div className="border border-[#1c1b18] p-6">
                    <p className="label-editorial mb-6">Características técnicas</p>
                    <ul className="flex flex-col gap-4">
                      {weapon.characteristics.map((c) => (
                        <li key={c} className="flex items-start gap-3">
                          <span className="w-4 h-px bg-[#b8963e] mt-3 flex-shrink-0" />
                          <span className="text-[#9a9690] text-sm leading-relaxed">{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>

              {i < weapons.length - 1 && (
                <div className="w-full h-px bg-[#1c1b18] mt-20" />
              )}
            </RevealSection>
          ))}
        </div>
      </section>
    </PageLayout>
  )
}
