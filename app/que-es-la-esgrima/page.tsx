import type { Metadata } from 'next'
import PageLayout from '@/components/PageLayout'
import PageHero from '@/components/PageHero'
import RevealSection from '@/components/RevealSection'

export const metadata: Metadata = {
  title: 'Qué es la esgrima',
  description:
    'Conocé qué es la esgrima, su historia, sus principios fundamentales y por qué es considerado el ajedrez en movimiento.',
}

export default function QueEsPage() {
  return (
    <PageLayout>
      <PageHero
        label="La disciplina"
        title="Qué es la"
        titleItalic="esgrima"
        subtitle="Un deporte de combate individual que une precisión física y estrategia mental en un único gesto de inigualable elegancia."
      />

      <article className="max-w-7xl mx-auto px-6 md:px-10 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Main content */}
          <div className="lg:col-span-8">
            <RevealSection>
              <div className="prose-esgrima">
                <p>
                  La esgrima es un deporte de combate individual que enfrenta a dos adversarios
                  —llamados esgrimistas o tiradores— que intentan tocarse mutuamente con un arma
                  blanca siguiendo un conjunto preciso de reglas. Más que una simple competencia
                  física, la esgrima es reconocida por la profundidad táctica que encierra cada
                  intercambio, lo que ha llevado a denominarla históricamente el &ldquo;ajedrez en movimiento&rdquo;.
                </p>

                <h2>Las tres armas</h2>
                <p>
                  La esgrima moderna se practica con tres armas distintas, cada una con sus propias
                  reglas, superficies de toque y filosofías de combate:
                </p>
                <ul>
                  <li><strong>El florete</strong>: arma de punta, con superficie de toque restringida al tronco y un estricto sistema de convención (derecho de vía) que premia al atacante.</li>
                  <li><strong>La espada</strong>: arma de punta, con el cuerpo entero como superficie válida y sin convención —quien toca primero gana el punto.</li>
                  <li><strong>El sable</strong>: arma de punta y corte, con superficie en la mitad superior del cuerpo y convención similar al florete.</li>
                </ul>

                <h2>El marco reglamentario</h2>
                <p>
                  Los combates modernos se desarrollan sobre una piste —pista de esgrima— de 14
                  metros de largo. Los esgrimistas visten indumentaria protectora compuesta por
                  máscara, chaquetilla y guante, y en competición utilizan sistemas electrónicos
                  de registro de toques que aseguran la imparcialidad del arbitraje.
                </p>
                <p>
                  Un asalto de competencia se gana cuando uno de los esgrimistas acumula el
                  número de toques establecido (generalmente cinco en asaltos individuales o quince
                  en finales), o cuando vence el tiempo de combate con mayor puntuación.
                </p>

                <h2>La dimensión mental</h2>
                <p>
                  Lo que distingue fundamentalmente a la esgrima de otros deportes de combate es
                  la importancia del elemento cognitivo. Cada asalto es un diálogo en tiempo real
                  entre dos inteligencias: leer al adversario, anticipar sus intenciones, diseñar
                  trampas tácticas, gestionar el ritmo del combate. La velocidad de ejecución es
                  irrelevante sin la claridad de decisión que la precede.
                </p>

                <h2>Un deporte para toda la vida</h2>
                <p>
                  La esgrima es uno de los pocos deportes en que la experiencia y la madurez
                  pueden compensar —y en muchos casos superar— la velocidad y la energía juvenil.
                  Un esgrimista experimentado de cuarenta años puede batir regularmente a
                  competidores veinte años menores, gracias a la capacidad táctica acumulada y
                  al refinamiento técnico que solo dan los años de práctica.
                </p>
                <p>
                  Esta característica hace de la esgrima un deporte con una curva de aprendizaje
                  larga y gratificante, en la que siempre hay un próximo nivel al que aspirar.
                </p>
              </div>
            </RevealSection>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <RevealSection delay={0.2} direction="right">
              <div className="sticky top-32 flex flex-col gap-8">
                <div className="border border-[#1c1b18] p-8">
                  <p className="label-editorial mb-6">En cifras</p>
                  <div className="flex flex-col gap-6">
                    {[
                      { value: '3', label: 'Armas olímpicas' },
                      { value: '14m', label: 'Largo de la piste' },
                      { value: '1896', label: 'Primer año olímpico' },
                      { value: '150+', label: 'Países afiliados a la FIE' },
                    ].map((item) => (
                      <div key={item.label} className="border-b border-[#1c1b18] pb-4 last:border-0 last:pb-0">
                        <p className="font-serif text-[#b8963e] text-3xl font-light">{item.value}</p>
                        <p className="text-[#5e5c58] text-xs mt-1 uppercase tracking-wider">{item.label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-l-2 border-[#b8963e] pl-6">
                  <p className="font-serif italic text-[#e8e3d8] text-lg leading-relaxed">
                    &ldquo;La esgrima es el único deporte en que el objetivo es tocar al adversario
                    sin ser tocado, usando solo la inteligencia de la punta.&rdquo;
                  </p>
                </div>
              </div>
            </RevealSection>
          </aside>
        </div>
      </article>
    </PageLayout>
  )
}
