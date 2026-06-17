import RevealSection from '@/components/RevealSection'
import Link from 'next/link'

export default function HomeWhat() {
  return (
    <section className="py-28 md:py-40 max-w-7xl mx-auto px-6 md:px-10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20 items-start">
        {/* Left: label + number */}
        <RevealSection className="md:col-span-3" direction="left">
          <p className="label-editorial mb-4">La disciplina</p>
          <p
            className="font-serif text-[#1c1b18] leading-none select-none"
            style={{ fontSize: 'clamp(6rem, 15vw, 18rem)' }}
          >
            01
          </p>
        </RevealSection>

        {/* Right: content */}
        <div className="md:col-span-9">
          <RevealSection delay={0.15}>
            <h2 className="font-serif font-light text-[#e8e3d8] leading-none mb-8"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 5.5rem)' }}>
              Un arte que<br />
              <em className="text-[#b8963e] italic">combina mente</em><br />
              y cuerpo
            </h2>
          </RevealSection>

          <RevealSection delay={0.25}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <p className="text-[#9a9690] leading-relaxed text-[1.05rem]">
                La esgrima es un deporte de combate individual que se practica con tres tipos de armas: el florete, la espada y el sable. Dos esgrimistas compiten intentando tocar al adversario mientras evitan ser tocados, siguiendo un estricto código de reglas y prioridades.
              </p>
              <p className="text-[#9a9690] leading-relaxed text-[1.05rem]">
                Más que un deporte físico, la esgrima es un ejercicio mental. Cada asalto exige lectura del rival, anticipación táctica y control emocional. Se la ha llamado el &ldquo;ajedrez en movimiento&rdquo; por la profundidad estratégica que encierra cada intercambio.
              </p>
            </div>
          </RevealSection>

          <RevealSection delay={0.35}>
            <div className="mt-10 pt-10 border-t border-[#1c1b18] flex items-center gap-6">
              <Link
                href="/que-es-la-esgrima"
                className="inline-flex items-center gap-3 label-editorial group"
              >
                <span className="text-[#e8e3d8] group-hover:text-[#b8963e] transition-colors">
                  Qué es la esgrima
                </span>
                <span className="block w-8 h-px bg-[#b8963e] group-hover:w-14 transition-all duration-500" />
              </Link>
            </div>
          </RevealSection>
        </div>
      </div>
    </section>
  )
}
