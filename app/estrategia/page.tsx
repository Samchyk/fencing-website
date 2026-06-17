import type { Metadata } from 'next'
import PageLayout from '@/components/PageLayout'
import PageHero from '@/components/PageHero'
import RevealSection from '@/components/RevealSection'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Estrategia y Mente',
  description:
    'La esgrima es un deporte de pensamiento rápido. Explorá los principios estratégicos, la psicología del combate y el rol de la inteligencia táctica.',
}

const principles = [
  {
    title: 'La iniciativa',
    body: 'Controlar quién ataca y cuándo es la forma más elevada de dominio táctico. La iniciativa no se toma solo atacando: también se toma amenazando, presionando, controlando la distancia. El esgrimista que dicta el ritmo del combate tiene la ventaja.',
  },
  {
    title: 'La distancia',
    body: 'La distancia correcta es aquella desde la cual podés atacar con una acción completa pero el adversario no puede tocarte sin preparación. Mantenerla o romperla es el núcleo de toda la táctica de la esgrima. Cada movimiento en la pista es, en esencia, una negociación de distancia.',
  },
  {
    title: 'El ritmo y el tiempo',
    body: 'Variar el ritmo de los movimientos desestabiliza las expectativas del adversario. Un esgrimista que siempre se mueve a la misma velocidad es predecible. La alternancia entre lentitud deliberada y explosión repentina es uno de los recursos tácticos más eficaces.',
  },
  {
    title: 'La preparación táctica',
    body: 'Ninguna acción directa funciona bien contra un adversario preparado. Antes de atacar, la esgrima táctica prepara el terreno: información sobre los reflejos del rival, creación de hábitos que se romperán, posicionamiento que limita sus opciones de respuesta.',
  },
  {
    title: 'La adaptación',
    body: 'El plan inicial de un combate inevitablemente entra en contacto con la realidad del adversario y debe modificarse. Los grandes esgrimistas no se aferran a sus planes: los usan como punto de partida y los abandonan cuando la pista exige otra cosa.',
  },
  {
    title: 'La segunda intención',
    body: 'Una de las herramientas más sofisticadas: hacer una acción cuyo propósito real no es el toque inmediato sino provocar una respuesta del adversario que será la que se busca explotar. Combate dentro del combate.',
  },
]

export default function EstrategiaPage() {
  return (
    <PageLayout>
      <PageHero
        label="Táctica y mente"
        title="Estrategia"
        titleItalic="en la pista"
        subtitle="La esgrima se gana antes en la mente que en el brazo. Los principios tácticos que separan al competidor del esgrimista."
      />

      {/* Opening */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-24">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <RevealSection direction="left">
            <div className="prose-esgrima">
              <p>
                El espadachín francés del siglo XVIII que llamó a la esgrima &ldquo;la conversación más honesta entre dos hombres&rdquo; capturó algo esencial: cada acción en la pista es simultáneamente una afirmación y una pregunta. El adversario responde, y en esa respuesta revela información que el esgrimista inteligente usa para construir la siguiente acción.
              </p>
              <p>
                La estrategia en esgrima opera en múltiples escalas de tiempo: la táctica del punto individual, el plan del asalto completo, y la estrategia del esgrimista que se desarrolla durante toda una carrera. Cada nivel tiene sus propias lógicas.
              </p>
            </div>
          </RevealSection>

          <RevealSection direction="right" delay={0.15}>
            <div className="relative aspect-square overflow-hidden">
              <Image
                src="/images/strategy.png"
                alt="Máscara y guante de esgrima — herramientas del combate estratégico"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/60 to-transparent" />
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Principles */}
      <section className="border-t border-[#1c1b18] py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <RevealSection>
            <p className="label-editorial mb-12">Principios tácticos</p>
          </RevealSection>

          <div className="grid md:grid-cols-2 gap-px bg-[#1c1b18]">
            {principles.map((p, i) => (
              <RevealSection key={p.title} delay={i * 0.07}>
                <div className="bg-[#080808] p-10 h-full group hover:bg-[#0d0c0a] transition-colors duration-300">
                  <div className="w-8 h-px bg-[#b8963e] mb-6" />
                  <h3 className="font-serif text-[1.5rem] font-light text-[#e8e3d8] mb-4 group-hover:text-[#b8963e] transition-colors duration-300">
                    {p.title}
                  </h3>
                  <p className="text-[#9a9690] text-sm leading-relaxed">
                    {p.body}
                  </p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Mental game */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid md:grid-cols-2 gap-16">
            <RevealSection>
              <p className="label-editorial mb-6">Psicología del combate</p>
              <h2 className="font-serif text-[clamp(2rem,4vw,3.5rem)] font-light text-[#e8e3d8] leading-tight mb-8">
                El adversario interior
              </h2>
              <div className="prose-esgrima">
                <p>
                  La máscara en la esgrima tiene un efecto paradójico: al ocultar el rostro, obliga a leer el cuerpo completo. Pero también funciona como una pantalla que puede proyectar miedos y expectativas propias. El adversario que parece invencible desde lejos muchas veces es menos peligroso de lo que la imaginación construye.
                </p>
                <p>
                  Los esgrimistas que han trabajado su psicología deportiva hablan de la importancia de competir contra la pista —contra las oportunidades y decisiones que el combate presenta— más que contra la persona del otro lado.
                </p>
              </div>
            </RevealSection>

            <RevealSection direction="right" delay={0.15}>
              <p className="label-editorial mb-6">El largo juego</p>
              <h2 className="font-serif text-[clamp(2rem,4vw,3.5rem)] font-light text-[#e8e3d8] leading-tight mb-8">
                Construir un estilo
              </h2>
              <div className="prose-esgrima">
                <p>
                  A lo largo de una carrera en la esgrima, cada practicante desarrolla un estilo propio: una manera de moverse, de atacar, de defender que es reconocible. Este estilo emerge de la combinación entre las capacidades físicas individuales, las preferencias tácticas y el trabajo de los maestros que lo formaron.
                </p>
                <p>
                  El estilo no es una limitación: es una identidad en la pista. Reconocerlo, cultivarlo conscientemente y saber cuándo salir de él para sorprender al adversario es parte de la madurez del esgrimista.
                </p>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Closing quote */}
      <section className="border-t border-[#1c1b18] py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <RevealSection>
            <div className="max-w-4xl">
              <blockquote className="font-serif text-[clamp(1.6rem,4vw,3.5rem)] font-light italic text-[#e8e3d8] leading-tight mb-8">
                &ldquo;El que gana en esgrima es el que piensa mejor, no el que se mueve más rápido.&rdquo;
              </blockquote>
              <p className="label-editorial text-[#5e5c58]">Aforismo del entrenamiento clásico</p>
            </div>
          </RevealSection>
        </div>
      </section>
    </PageLayout>
  )
}
