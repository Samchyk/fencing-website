import type { Metadata } from 'next'
import PageLayout from '@/components/PageLayout'
import PageHero from '@/components/PageHero'
import RevealSection from '@/components/RevealSection'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Guía para Principiantes',
  description:
    'Todo lo que necesitás saber antes de empezar a practicar esgrima. Qué esperar de las primeras clases, qué equipamiento conseguir y cómo avanzar.',
}

const steps = [
  {
    number: '01',
    title: 'Elegí un club',
    body: 'El primer paso es encontrar un club de esgrima cerca de donde vivís. La calidad del instructor es más importante que las instalaciones. Buscá un lugar donde se practiquen regularmente las tres armas, o al menos la que te interesa, y donde haya esgrimistas de diferentes niveles.',
  },
  {
    number: '02',
    title: 'Las primeras clases',
    body: 'Los primeros meses de entrenamiento son casi exclusivamente de técnica básica: la guardia, el avance, el retroceso, la estocada simple. Puede parecer lento para quienes esperan empezar a combatir rápidamente, pero este período de fundamentos es lo que determina el techo técnico del esgrimista.',
  },
  {
    number: '03',
    title: 'El equipamiento inicial',
    body: 'Para empezar, la mayoría de los clubes prestan el equipamiento básico. Cuando decidas comprarlo, la prioridad es la máscara —que sea de tu talla y esté en buen estado— y los guantes. La chaqueta y el arma pueden esperar hasta que estés seguro de la disciplina que querés practicar.',
  },
  {
    number: '04',
    title: 'El primer asalto',
    body: 'El primer asalto libre es un momento de revelación: de pronto todo lo que aprendiste en la platea se vuelve mucho más difícil bajo la presión de un adversario real que se mueve, ataca y responde. Es normal. Los movimientos que en platea son automáticos vuelven a ser conscientes bajo presión.',
  },
  {
    number: '05',
    title: 'La primera competencia',
    body: 'Participar en una competencia, aunque sea local, es una experiencia cualitativamente diferente al entrenamiento. La presión cambia la ejecución técnica, revela los hábitos automáticos y genera aprendizajes que ninguna cantidad de asaltos de entrenamiento puede reemplazar.',
  },
  {
    number: '06',
    title: 'La constancia como virtud central',
    body: 'La esgrima es un deporte de progresión lenta pero sostenida. Los saltos de nivel se producen después de períodos largos de trabajo acumulado. La constancia en la asistencia a los entrenamientos, más que la intensidad aislada, es el factor que más predice el desarrollo técnico.',
  },
]

const faqs = [
  {
    q: '¿Desde qué edad se puede practicar esgrima?',
    a: 'Los niños pueden comenzar a partir de los 7-8 años con programas adaptados. La mayoría de los clubes tienen divisiones juveniles activas. No existe un límite superior de edad: hay esgrimistas competitivos mayores de 60 años.',
  },
  {
    q: '¿Qué tan peligroso es?',
    a: 'La esgrima tiene una de las tasas de lesión más bajas entre los deportes de combate. El equipamiento protector es efectivo y las reglas están diseñadas para minimizar el riesgo. Las lesiones más comunes son las musculares, típicas de cualquier deporte de alta exigencia física.',
  },
  {
    q: '¿Cuánto cuesta el equipamiento?',
    a: 'Un equipo completo de entrada puede costar entre $80.000 y $200.000 ARS dependiendo de la marca y la modalidad. El equipamiento de nivel FIE para competencias internacionales es significativamente más caro. Muchos clubes tienen equipamiento de préstamo o de segunda mano disponible.',
  },
  {
    q: '¿Con qué arma conviene empezar?',
    a: 'El florete es la herramienta de aprendizaje clásica: su sistema de prioridad enseña principios tácticos fundamentales y su hoja liviana facilita el trabajo técnico inicial. Sin embargo, algunos instructores prefieren empezar con espada por su mayor libertad táctica. Consultá con tu instructor.',
  },
  {
    q: '¿Es necesaria una buena condición física previa?',
    a: 'No. La esgrima desarrolla las cualidades físicas que necesita: movilidad, velocidad de reacción, potencia de piernas. Lo que sí es importante es una disposición para el trabajo sistemático y la concentración prolongada.',
  },
]

export default function GuiaPrincipiantesPage() {
  return (
    <PageLayout>
      <PageHero
        label="Bienvenida"
        title="Guía para"
        titleItalic="Principiantes"
        subtitle="Si estás pensando en empezar a practicar esgrima, esta guía cubre todo lo que necesitás saber antes de tu primera clase."
      />

      {/* Intro */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-24">
        <RevealSection>
          <div className="max-w-3xl">
            <div className="prose-esgrima">
              <p>
                La esgrima es un deporte que combina demandas físicas y cognitivas de manera singular. No es solo velocidad y fuerza: es lectura del adversario, toma de decisiones bajo presión, manejo del espacio y el tiempo. Esta combinación hace que sea accesible para personas de diferentes perfiles físicos y que mantenga su desafío durante toda la vida deportiva del practicante.
              </p>
              <p>
                Esta guía está diseñada para quienes se acercan a la esgrima por primera vez. No pretende reemplazar la instrucción de un maestro, sino dar el contexto que ayuda a aprovechar mejor esa instrucción desde el primer día.
              </p>
            </div>
          </div>
        </RevealSection>
      </section>

      {/* Step by step */}
      <section className="border-t border-[#1c1b18] py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <RevealSection>
            <p className="label-editorial mb-12">El camino del principiante</p>
          </RevealSection>

          <div className="flex flex-col gap-px bg-[#1c1b18]">
            {steps.map((step, i) => (
              <RevealSection key={step.number} delay={i * 0.07}>
                <div className="bg-[#080808] p-8 md:p-10 hover:bg-[#0d0c0a] transition-colors duration-300 group">
                  <div className="flex gap-6 md:gap-12 items-start">
                    <span className="label-editorial text-[#b8963e] text-[0.7rem] mt-1 flex-shrink-0 w-8">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="font-serif text-[1.4rem] font-light text-[#e8e3d8] mb-3 group-hover:text-[#b8963e] transition-colors duration-300">
                        {step.title}
                      </h3>
                      <p className="text-[#9a9690] text-sm leading-relaxed max-w-2xl">
                        {step.body}
                      </p>
                    </div>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <RevealSection>
            <p className="label-editorial mb-4">Preguntas frecuentes</p>
            <h2 className="font-serif text-[clamp(2rem,5vw,4rem)] font-light text-[#e8e3d8] leading-none mb-16">
              Lo que todos preguntan
            </h2>
          </RevealSection>

          <div className="flex flex-col gap-px bg-[#1c1b18] max-w-4xl">
            {faqs.map((faq, i) => (
              <RevealSection key={i} delay={i * 0.06}>
                <div className="bg-[#080808] p-8 hover:bg-[#0d0c0a] transition-colors duration-300">
                  <h3 className="font-serif text-lg font-light text-[#e8e3d8] mb-3">
                    {faq.q}
                  </h3>
                  <p className="text-[#9a9690] text-sm leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA to related pages */}
      <section className="border-t border-[#1c1b18] py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <RevealSection>
            <p className="label-editorial mb-10">Continuá explorando</p>
          </RevealSection>

          <div className="grid md:grid-cols-3 gap-px bg-[#1c1b18]">
            {[
              { href: '/tecnicas-y-entrenamiento', label: 'Técnicas', desc: 'Las acciones fundamentales explicadas en detalle.' },
              { href: '/equipamiento', label: 'Equipamiento', desc: 'Qué necesitás y cómo elegirlo correctamente.' },
              { href: '/modalidades', label: 'Modalidades', desc: 'Florete, espada y sable: diferencias clave.' },
            ].map((item, i) => (
              <RevealSection key={item.href} delay={i * 0.1}>
                <Link href={item.href} className="block bg-[#080808] p-8 group hover:bg-[#0d0c0a] transition-colors duration-300 h-full">
                  <p className="label-editorial text-[#5e5c58] mb-4">{item.label}</p>
                  <p className="text-[#9a9690] text-sm leading-relaxed mb-6">{item.desc}</p>
                  <span className="inline-flex items-center gap-3 label-editorial group-hover:text-[#b8963e] transition-colors duration-200 text-[#e8e3d8]">
                    Leer
                    <span className="block w-4 h-px bg-[#b8963e] group-hover:w-8 transition-all duration-500" />
                  </span>
                </Link>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
