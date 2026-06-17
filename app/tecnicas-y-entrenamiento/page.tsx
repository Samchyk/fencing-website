import type { Metadata } from 'next'
import PageLayout from '@/components/PageLayout'
import PageHero from '@/components/PageHero'
import RevealSection from '@/components/RevealSection'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Técnicas y Entrenamiento',
  description:
    'Explorá las técnicas fundamentales de la esgrima: ataques, defensas, movimientos de piernas y método de entrenamiento para mejorar en la pista.',
}

const techniques = [
  {
    number: '01',
    name: 'El Ataque Directo',
    description:
      'La acción ofensiva más simple y directa. Una extensión de brazo acompañada de un avance que culmina en la estocada, todo en un movimiento fluido y sin interrupciones. La limpieza de su ejecución determina su efectividad.',
  },
  {
    number: '02',
    name: 'La Finta',
    description:
      'Movimiento intencional destinado a engañar al adversario, provocar una reacción defensiva y explotarla. La finta solo funciona si el adversario la cree: debe ser amenazante, comprometida, convincente.',
  },
  {
    number: '03',
    name: 'La Parada',
    description:
      'Acción defensiva que desvía o bloquea el arma del adversario. Existen ocho posiciones de parada numeradas que cubren los sectores del cuerpo. Cada parada abre un camino para la respuesta ofensiva.',
  },
  {
    number: '04',
    name: 'La Respuesta',
    description:
      'Ataque ejecutado inmediatamente después de una parada exitosa. La respuesta aprovecha el momento de vulnerabilidad del adversario cuya acción fue desviada. Tiene prioridad reglamentaria en el florete y el sable.',
  },
  {
    number: '05',
    name: 'El Contrataque',
    description:
      'Acción ofensiva ejecutada dentro de la acción del adversario, con la intención de llegar antes o al mismo tiempo. Requiere una lectura precisa del tiempo y de la línea del ataque recibido.',
  },
  {
    number: '06',
    name: 'El Batido',
    description:
      'Acción sobre el arma del adversario que busca desviarla o perturbar su guardia antes de atacar. El batido efectivo abre la línea sin revelar la intención de ataque.',
  },
]

export default function TecnicasPage() {
  return (
    <PageLayout>
      <PageHero
        label="Fundamentos"
        title="Técnicas y"
        titleItalic="Entrenamiento"
        subtitle="El repertorio técnico de la esgrima es extenso y preciso. Cada acción tiene nombre, reglas de ejecución y contexto táctico."
      />

      {/* Opening section */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-24">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <RevealSection direction="left">
            <div className="prose-esgrima">
              <p>
                La técnica en esgrima no es un fin en sí mismo: es el vocabulario que permite expresar la táctica. Un esgrimista con técnica pobre no puede ejecutar las ideas que su mente concibe; uno con técnica sólida puede improvisar, adaptar y crear en tiempo real.
              </p>
              <p>
                El aprendizaje técnico sigue una progresión lógica: primero los movimientos fundamentales —el avance, el retroceso, la guardia—, luego los ataques simples, después las acciones compuestas. Cada etapa construye sobre la anterior.
              </p>
              <p>
                Lo que distingue al esgrimista avanzado no es que conozca más técnicas, sino que ejecuta las fundamentales con mayor precisión, velocidad y adaptabilidad.
              </p>
            </div>
          </RevealSection>

          <RevealSection direction="right" delay={0.15}>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/images/training.png"
                alt="Esgrimista ejecutando técnica de ataque"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/60 to-transparent" />
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Techniques grid */}
      <section className="border-t border-[#1c1b18] py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <RevealSection>
            <p className="label-editorial mb-12">Acciones fundamentales</p>
          </RevealSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#1c1b18]">
            {techniques.map((tech, i) => (
              <RevealSection key={tech.number} delay={i * 0.07}>
                <div className="bg-[#080808] p-8 h-full group hover:bg-[#0d0c0a] transition-colors duration-300">
                  <span className="label-editorial text-[#3a3836] mb-4 block">{tech.number}</span>
                  <h3 className="font-serif text-[1.4rem] font-light text-[#e8e3d8] mb-4 group-hover:text-[#b8963e] transition-colors duration-300">
                    {tech.name}
                  </h3>
                  <p className="text-[#9a9690] text-sm leading-relaxed">
                    {tech.description}
                  </p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Training methodology */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <RevealSection>
            <p className="label-editorial mb-6">Metodología</p>
            <h2 className="font-serif text-[clamp(2rem,5vw,4.5rem)] font-light text-[#e8e3d8] leading-none mb-16 max-w-3xl">
              Cómo se estructura el entrenamiento
            </h2>
          </RevealSection>

          <div className="grid md:grid-cols-2 gap-16">
            <RevealSection direction="left">
              <div className="prose-esgrima">
                <h2>Entrenamiento de platea</h2>
                <p>
                  La platea es el trabajo en espejo frente al maestro o un compañero. Se practican acciones aisladas o secuencias cortas con el objetivo de fijar los patrones motrices correctos. Es el espacio del aprendizaje deliberado, sin la presión del combate real.
                </p>
                <h2>El asalto de entrenamiento</h2>
                <p>
                  El asalto libre —la práctica de combate con un compañero— es donde la técnica se pone a prueba. A diferencia de la competencia, el asalto de entrenamiento debe ser un laboratorio: un espacio para experimentar, cometer errores y aprender de ellos.
                </p>
              </div>
            </RevealSection>

            <RevealSection direction="right" delay={0.15}>
              <div className="prose-esgrima">
                <h2>Trabajo físico</h2>
                <p>
                  La esgrima requiere una preparación física específica. La movilidad articular —especialmente de las caderas, rodillas y tobillos— es fundamental. La velocidad de reacción, la potencia de piernas y la resistencia aeróbica son las cualidades físicas más relevantes para la pista.
                </p>
                <h2>El video como herramienta</h2>
                <p>
                  El análisis de video propio y del adversario se ha convertido en una herramienta central del entrenamiento de alto rendimiento. Ver los propios movimientos desde afuera permite identificar errores que en la práctica son imperceptibles.
                </p>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="border-t border-[#1c1b18] py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <RevealSection>
            <blockquote className="font-serif text-[clamp(1.5rem,4vw,3.5rem)] font-light italic text-[#e8e3d8] leading-tight max-w-4xl">
              &ldquo;La técnica perfecta es aquella que el adversario no puede ver venir.&rdquo;
            </blockquote>
            <p className="label-editorial mt-8 text-[#5e5c58]">Principio clásico de la esgrima</p>
          </RevealSection>
        </div>
      </section>
    </PageLayout>
  )
}
