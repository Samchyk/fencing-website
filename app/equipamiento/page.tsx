import type { Metadata } from 'next'
import PageLayout from '@/components/PageLayout'
import PageHero from '@/components/PageHero'
import RevealSection from '@/components/RevealSection'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Equipamiento',
  description:
    'Todo lo que necesitás saber sobre el equipamiento de esgrima: la máscara, el guante, la chaqueta y los tres tipos de armas.',
}

const equipment = [
  {
    name: 'La máscara',
    description:
      'Protege el rostro y la cabeza. Está compuesta por una rejilla metálica resistente a impactos y un babero de tela gruesa que protege el cuello. En el sable, la máscara incorpora un conductor metálico. La máscara bien ajustada es la primera línea de defensa del esgrimista.',
    detail: 'Material: malla de acero galvanizado + espuma absorbente',
  },
  {
    name: 'La chaqueta',
    description:
      'Cubre el torso y los brazos. En competencia debe ser de material resistente a punciones —ballesta o kevlar— y cubrir la zona de superficie válida. Se combina con una plastron o peto interior que añade una capa adicional de protección bajo el brazo del arma.',
    detail: 'Material: ballesta / kevlar en competencia',
  },
  {
    name: 'El guante',
    description:
      'Protege la mano y parte del antebrazo de la espada. Está acolchado en el dorso y tiene un puño extendido que evita que la hoja del adversario entre por la manga. La movilidad de los dedos debe preservarse para mantener el control del arma.',
    detail: 'Uso: mano del arma exclusivamente',
  },
  {
    name: 'El pantalón y las medias',
    description:
      'El pantalón de esgrima termina debajo de la rodilla. Las medias largas cubren desde ahí hasta el calzado. Esta combinación protege la pierna de pinchazos que puedan ocurrir en acciones al tronco que desvían hacia abajo.',
    detail: 'Talla: hasta la rodilla + medias largas',
  },
  {
    name: 'El calzado',
    description:
      'El calzado de esgrima tiene una suela reforzada en la zona del talón y el metatarso del pie delantero —las zonas que más impacto reciben en los avances y estocadas. La suela es plana y antideslizante.',
    detail: 'Suela: plana con refuerzo lateral',
  },
]

const weapons = [
  {
    name: 'Florete',
    weight: '500 g (máx.)',
    length: '110 cm (máx.)',
    blade: 'Rectangular, flexible',
    tip: 'Botón de presión electrónico',
    target: 'Solo el tronco',
    description:
      'El arma de aprendizaje por excelencia. El florete tiene la superficie válida más reducida —solo el tronco— y un sistema de prioridad (derecho de vía) que premia la iniciativa táctica. La hoja es liviana y flexible, diseñada para la precisión más que para la fuerza.',
  },
  {
    name: 'Espada',
    weight: '770 g (máx.)',
    length: '110 cm (máx.)',
    blade: 'Triangular, rígida',
    tip: 'Botón de presión electrónico',
    target: 'Todo el cuerpo',
    description:
      'La espada es la modalidad más cercana al duelo histórico: todo el cuerpo es superficie válida y no existe sistema de prioridad. Cualquier toque simultáneo es punto para ambos. La estrategia es más paciente, basada en la creación de la distancia correcta.',
  },
  {
    name: 'Sable',
    weight: '500 g (máx.)',
    length: '105 cm (máx.)',
    blade: 'Trapezoidal, flexible',
    tip: 'Sin botón — toca por contacto',
    target: 'Tronco, brazos, cabeza',
    description:
      'El sable es el arma más dinámica. La superficie válida incluye el tronco, los brazos y la cabeza, y los toques pueden realizarse tanto con la punta como con el filo. Esto genera combates de alta velocidad con secuencias de ataque continuo.',
  },
]

export default function EquipamientoPage() {
  return (
    <PageLayout>
      <PageHero
        label="Materiales"
        title="El"
        titleItalic="Equipamiento"
        subtitle="Cada pieza del equipamiento de esgrima cumple una función precisa. Protección, funcionalidad y precisión son los criterios que guiaron su diseño."
      />

      {/* Intro with image */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-24">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <RevealSection direction="left">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/images/equipment.png"
                alt="Equipamiento de esgrima sobre superficie oscura"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/40 to-transparent" />
            </div>
          </RevealSection>

          <RevealSection direction="right" delay={0.15}>
            <p className="label-editorial mb-6">Protección y función</p>
            <div className="prose-esgrima">
              <p>
                El equipamiento de esgrima es el resultado de siglos de evolución desde los materiales del duelo histórico hasta los textiles técnicos contemporáneos. Hoy, los estándares de la Federación Internacional de Esgrima (FIE) establecen los requisitos de resistencia y funcionalidad que cada pieza debe cumplir en competencia oficial.
              </p>
              <p>
                A nivel recreativo y de formación, los requisitos son menos estrictos. Pero la lógica del equipamiento —proteger sin limitar el movimiento— permanece igual en todos los niveles.
              </p>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Equipment list */}
      <section className="border-t border-[#1c1b18] py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <RevealSection>
            <p className="label-editorial mb-12">Indumentaria y protección</p>
          </RevealSection>

          <div className="flex flex-col gap-px bg-[#1c1b18]">
            {equipment.map((item, i) => (
              <RevealSection key={item.name} delay={i * 0.06}>
                <div className="bg-[#080808] p-8 md:p-10 group hover:bg-[#0d0c0a] transition-colors duration-300">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="font-serif text-[1.5rem] font-light text-[#e8e3d8] mb-3 group-hover:text-[#b8963e] transition-colors duration-300">
                        {item.name}
                      </h3>
                      <p className="text-[#9a9690] text-sm leading-relaxed max-w-2xl">
                        {item.description}
                      </p>
                    </div>
                    <div className="flex-shrink-0">
                      <span className="label-editorial text-[#5e5c58] text-[0.6rem]">{item.detail}</span>
                    </div>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Weapons comparison */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <RevealSection>
            <p className="label-editorial mb-4">Las armas</p>
            <h2 className="font-serif text-[clamp(2rem,5vw,4.5rem)] font-light text-[#e8e3d8] leading-none mb-16">
              Tres armas, tres mundos
            </h2>
          </RevealSection>

          <div className="grid md:grid-cols-3 gap-8">
            {weapons.map((weapon, i) => (
              <RevealSection key={weapon.name} delay={i * 0.1}>
                <div className="border border-[#1c1b18] p-8 h-full group hover:border-[#b8963e]/40 transition-colors duration-500">
                  <h3 className="font-serif text-[2rem] font-light text-[#b8963e] mb-6 leading-none">
                    {weapon.name}
                  </h3>
                  <p className="text-[#9a9690] text-sm leading-relaxed mb-8">
                    {weapon.description}
                  </p>

                  <div className="flex flex-col gap-3 border-t border-[#1c1b18] pt-6">
                    {[
                      { label: 'Peso máximo', value: weapon.weight },
                      { label: 'Longitud máxima', value: weapon.length },
                      { label: 'Hoja', value: weapon.blade },
                      { label: 'Punta', value: weapon.tip },
                      { label: 'Superficie válida', value: weapon.target },
                    ].map((spec) => (
                      <div key={spec.label} className="flex justify-between items-start gap-4">
                        <span className="label-editorial text-[#3a3836] text-[0.58rem]">{spec.label}</span>
                        <span className="text-[#9a9690] text-xs text-right">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Electronic scoring */}
      <section className="border-t border-[#1c1b18] py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid md:grid-cols-2 gap-16">
            <RevealSection>
              <p className="label-editorial mb-6">Tecnología</p>
              <h2 className="font-serif text-[clamp(1.8rem,4vw,3.5rem)] font-light text-[#e8e3d8] leading-tight mb-8">
                El sistema de puntuación electrónico
              </h2>
              <div className="prose-esgrima">
                <p>
                  Desde mediados del siglo XX, la esgrima de competencia usa un sistema de puntuación electrónico que registra los toques con mayor precisión que el ojo humano. Las armas se conectan mediante cables o sistemas inalámbricos a un aparato de puntuación que indica visualmente qué lado anotó.
                </p>
                <p>
                  El esgrimista lleva un chaleco conductor (en florete y sable) o un lazo corporal (en espada) que cierra el circuito eléctrico cuando el toque es válido. Este sistema permite al árbitro concentrarse en las acciones y sus prioridades en lugar de intentar ver el punto de contacto.
                </p>
              </div>
            </RevealSection>

            <RevealSection direction="right" delay={0.15}>
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src="/images/espada.png"
                  alt="Detalle de hoja de espada de esgrima"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/40 to-transparent" />
              </div>
            </RevealSection>
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
