import Image from 'next/image'
import Link from 'next/link'
import RevealSection from '@/components/RevealSection'

const cards = [
  {
    href: '/tecnicas-y-entrenamiento',
    label: 'Entrenamiento',
    title: 'Técnicas y preparación',
    image: '/images/training.png',
    desc: 'Los fundamentos del movimiento, el ataque y la defensa.',
  },
  {
    href: '/historia',
    label: 'Historia',
    title: 'La esgrima en Argentina',
    image: '/images/history.png',
    desc: 'Una tradición que nació con el país y creció con cada generación.',
  },
  {
    href: '/estrategia',
    label: 'Mente',
    title: 'Estrategia y precisión',
    image: '/images/strategy.png',
    desc: 'El combate se gana primero en la mente, luego en la pista.',
  },
  {
    href: '/equipamiento',
    label: 'Equipamiento',
    title: 'El armamento del esgrimista',
    image: '/images/equipment.png',
    desc: 'Conocé cada componente del equipo de esgrima moderno.',
  },
]

export default function HomePreviewGrid() {
  return (
    <section className="py-20 md:py-32 bg-[#0d0c0a] border-t border-[#1c1b18]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <RevealSection>
          <div className="flex items-center gap-6 mb-16">
            <p className="label-editorial">Explorar</p>
            <div className="flex-1 h-px bg-[#1c1b18]" />
          </div>
        </RevealSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#1c1b18]">
          {cards.map((card, i) => (
            <RevealSection key={card.href} delay={i * 0.1}>
              <Link
                href={card.href}
                className="group relative block bg-[#0d0c0a] overflow-hidden aspect-[4/3]"
              >
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105 opacity-60 group-hover:opacity-80"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/40 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8">
                  <p className="label-editorial mb-2">{card.label}</p>
                  <h3 className="font-serif font-light text-[#e8e3d8] mb-2"
                    style={{ fontSize: 'clamp(1.4rem, 3vw, 2.2rem)' }}>
                    {card.title}
                  </h3>
                  <p className="text-[#9a9690] text-sm leading-relaxed max-w-xs">
                    {card.desc}
                  </p>
                  <div className="mt-4 flex items-center gap-3">
                    <span className="label-editorial text-[#e8e3d8] group-hover:text-[#b8963e] transition-colors">
                      Leer más
                    </span>
                    <span className="block w-5 h-px bg-[#b8963e] group-hover:w-10 transition-all duration-500" />
                  </div>
                </div>
              </Link>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  )
}
