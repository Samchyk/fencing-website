import type { Metadata } from 'next'
import PageLayout from '@/components/PageLayout'
import PageHero from '@/components/PageHero'
import RevealSection from '@/components/RevealSection'

export const metadata: Metadata = {
  title: 'Curiosidades',
  description:
    'Datos fascinantes y curiosidades sobre la esgrima que quizás no conocías. Historia, récords, ciencia y anécdotas del deporte del arma.',
}

const curiosities = [
  {
    number: '01',
    fact: 'La acción más rápida documentada en la esgrima olímpica se ejecutó en menos de 2 milisegundos —más rápido de lo que el ojo humano puede procesar conscientemente.',
    tag: 'Ciencia',
  },
  {
    number: '02',
    fact: 'La esgrima es uno de los cinco únicos deportes que han estado presentes en todos los Juegos Olímpicos modernos desde Atenas 1896, junto con el atletismo, la gimnasia, el ciclismo y la natación.',
    tag: 'Historia',
  },
  {
    number: '03',
    fact: 'El término "florete" (foil en inglés) proviene del francés antiguo. Originalmente era el arma de entrenamiento con la punta cubierta para no herir al compañero durante la práctica.',
    tag: 'Etimología',
  },
  {
    number: '04',
    fact: 'Durante el siglo XVIII, las escuelas de esgrima en Europa eran instituciones sociales de primer orden. Ser alumno de un maestro reconocido equivalía a tener una carta de presentación en los círculos aristocráticos.',
    tag: 'Historia social',
  },
  {
    number: '05',
    fact: 'En los primeros Juegos Olímpicos de 1896, se permitió la participación de maestros de esgrima profesionales junto a los amateurs. Fue uno de los pocos deportes olímpicos de esa era que admitía esta distinción.',
    tag: 'Olimpismo',
  },
  {
    number: '06',
    fact: 'La mascarilla de esgrima inspiró el diseño del casco de Darth Vader en la saga Star Wars. George Lucas contrató a un diseñador de trajes de esgrima para crear los elementos de la armadura de los personajes de la saga.',
    tag: 'Cultura pop',
  },
  {
    number: '07',
    fact: 'Los esgrimistas de élite toman entre 25 y 35 decisiones tácticas por minuto durante un asalto de competencia. Muchas de esas decisiones se procesan a nivel subconsciente.',
    tag: 'Neurociencia',
  },
  {
    number: '08',
    fact: 'La palabra "esgrima" deriva del provenzal "escrima" y del germánico antiguo "skirmen", que significa proteger o defender. La etimología refuerza que el origen del arte era esencialmente defensivo.',
    tag: 'Etimología',
  },
  {
    number: '09',
    fact: 'En la esgrima histórica medieval, los maestros de armas escribían manuales ilustrados llamados "Fechtbücher" (libros de pelea) que representaban técnicas mediante secuencias dibujadas. Algunos de estos manuscritos del siglo XIV son la fuente de los sistemas de esgrima histórica que se practican hoy.',
    tag: 'Historia',
  },
  {
    number: '10',
    fact: 'Las pruebas de espada femenina no se incorporaron a los Juegos Olímpicos hasta Atlanta 1996. El sable femenino tuvo que esperar hasta Atenas 2004 —108 años después de que el sable masculino debutara en 1896.',
    tag: 'Género e historia',
  },
  {
    number: '11',
    fact: 'La esgrima es uno de los pocos deportes en que la zurdería representa una ventaja real y estadísticamente documentada. Los esgrimistas zurdos tienen menos exposición a contrincantes zurdos durante su formación, por lo que sus patrones de movimiento son menos familiares para la mayoría de los rivales.',
    tag: 'Estadística',
  },
  {
    number: '12',
    fact: 'La Federación Internacional de Esgrima (FIE), fundada en 1913, es una de las federaciones deportivas internacionales más antiguas del mundo. Su sede está en Lausana, Suiza.',
    tag: 'Institucional',
  },
]

export default function CuriosidadesPage() {
  return (
    <PageLayout>
      <PageHero
        label="Lo que no sabías"
        title="Curiosidades"
        titleItalic="del arma"
        subtitle="Doce datos sobre la esgrima que iluminan dimensiones del deporte que no son evidentes en la pista."
      />

      {/* Curiosities list */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-24">
        <div className="grid md:grid-cols-2 gap-px bg-[#1c1b18]">
          {curiosities.map((item, i) => (
            <RevealSection key={item.number} delay={i * 0.05}>
              <div className="bg-[#080808] p-8 md:p-10 h-full hover:bg-[#0d0c0a] transition-colors duration-300 group">
                <div className="flex items-start gap-6 mb-4">
                  <span className="label-editorial text-[#b8963e] text-[0.65rem] flex-shrink-0 mt-1">
                    {item.number}
                  </span>
                  <span className="label-editorial text-[#3a3836] text-[0.58rem]">
                    {item.tag}
                  </span>
                </div>
                <p className="text-[#9a9690] text-sm leading-relaxed group-hover:text-[#e8e3d8] transition-colors duration-500">
                  {item.fact}
                </p>
              </div>
            </RevealSection>
          ))}
        </div>
      </section>

      {/* Closing section */}
      <section className="border-t border-[#1c1b18] py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <RevealSection>
            <div className="max-w-3xl">
              <p className="label-editorial mb-6">Sobre este deporte</p>
              <p className="font-serif text-[clamp(1.4rem,3vw,2.2rem)] font-light text-[#e8e3d8] leading-tight mb-8">
                La esgrima es un deporte con más de cinco siglos de historia codificada. Cada detalle tiene una razón de ser.
              </p>
              <div className="prose-esgrima">
                <p>
                  Lo que distingue a la esgrima de casi cualquier otro deporte de combate es la profundidad de su tradición intelectual. Los maestros europeos de los siglos XV al XVIII no solo enseñaban técnica: sistematizaban el conocimiento, lo escribían, lo debatían. Esa cultura de codificación y transmisión es la razón por la cual hoy podemos reconstruir sistemas de combate de 600 años de antigüedad con una precisión considerable.
                </p>
                <p>
                  Cada curiosidad en esta lista es una ventana a esa profundidad: la ciencia de las decisiones en milisegundos, la historia de las exclusiones y las inclusiones, la lingüística de los términos técnicos, las influencias que el deporte ejerció sobre la cultura popular sin que esta lo supiera.
                </p>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>
    </PageLayout>
  )
}
