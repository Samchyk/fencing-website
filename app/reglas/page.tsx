import type { Metadata } from 'next'
import PageLayout from '@/components/PageLayout'
import PageHero from '@/components/PageHero'
import RevealSection from '@/components/RevealSection'

export const metadata: Metadata = {
  title: 'Reglas y desarrollo del combate',
  description:
    'Las reglas de la esgrima: cómo se desarrolla un combate, el sistema de puntuación y las convenciones de cada arma.',
}

export default function ReglasPage() {
  return (
    <PageLayout>
      <PageHero
        label="Reglamento"
        title="Reglas y desarrollo"
        titleItalic="del combate"
        subtitle="El combate de esgrima está regido por un conjunto de reglas que equilibran la agresividad con la técnica y definen quién tiene el derecho de atacar."
      />

      <article className="max-w-7xl mx-auto px-6 md:px-10 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-8 prose-esgrima">
            <RevealSection>
              <h2>Estructura de un combate</h2>
              <p>
                Un combate de esgrima se compone de asaltos delimitados en el tiempo y en el
                puntaje. En competiciones individuales de nivel básico, el objetivo es alcanzar
                cinco toques. En las rondas directas de competencias mayores, el límite es quince
                toques distribuidos en tres períodos de tres minutos cada uno.
              </p>
              <p>
                Entre cada período hay una pausa. El esgrimista que lidera al final del tiempo
                reglamentario gana; si hay empate, se agrega un minuto de tiempo extra con un
                toque decisivo. Antes de ese período extra, se sortea a quién se le asignaría la
                victoria si el tiempo venciera sin toques —el llamado &ldquo;punto de prioridad&rdquo;.
              </p>
            </RevealSection>

            <RevealSection delay={0.1}>
              <h2>El sistema de convención</h2>
              <p>
                En el florete y el sable, el sistema de convención determina quién tiene el
                &ldquo;derecho de vía&rdquo; —la prioridad para atacar en cada momento. Este sistema fue
                diseñado originalmente para simular las reglas del duelo: en un duelo real, el
                defensor que ignora el ataque para contraatacar recibiría un golpe antes de que
                el suyo llegue.
              </p>
              <p>
                El derecho de vía funciona de la siguiente manera:
              </p>
              <ul>
                <li>El esgrimista que inicia el ataque tiene prioridad.</li>
                <li>Si el defensor para el ataque con una parada válida, adquiere la prioridad para responder (la respuesta).</li>
                <li>Si ambos tocan simultáneamente, gana quien tenía la prioridad según el árbitro.</li>
                <li>En la espada no existe este sistema: el primero en tocar gana siempre.</li>
              </ul>
            </RevealSection>

            <RevealSection delay={0.15}>
              <h2>Las sanciones y tarjetas</h2>
              <p>
                La esgrima tiene un sistema de sanciones progresivas representadas por tarjetas
                de colores similares a las del fútbol:
              </p>
              <ul>
                <li><strong>Tarjeta amarilla</strong>: advertencia sin penalidad de punto. Se aplica por infracciones menores como agarrar al adversario, empujarlo o salir de la piste deliberadamente.</li>
                <li><strong>Tarjeta roja</strong>: concede un toque al adversario. Se aplica ante una segunda infracción similar.</li>
                <li><strong>Tarjeta negra</strong>: descalificación. Se reserva para conductas gravemente antideportivas.</li>
              </ul>
            </RevealSection>

            <RevealSection delay={0.2}>
              <h2>El rol del árbitro</h2>
              <p>
                El árbitro —en francés, *le président de jury*— es la autoridad máxima en la
                piste. Dirige el combate con comandos estandarizados en francés (la lengua
                tradicional de la esgrima): &ldquo;En garde&rdquo; (en guardia), &ldquo;Prêts?&rdquo; (¿listos?) y
                &ldquo;Allez&rdquo; (¡adelante!). Al detener el combate usa &ldquo;Halt&rdquo;.
              </p>
              <p>
                En los casos donde la electrónica no determina claramente la prioridad —especialmente
                en el florete y el sable— el árbitro analiza la acción y asigna el toque según
                su interpretación de las convenciones. Esta función requiere un profundo conocimiento
                técnico y es uno de los aspectos más debatidos y complejos de la esgrima.
              </p>
            </RevealSection>

            <RevealSection delay={0.25}>
              <h2>La superficie de toque</h2>
              <p>
                Cada arma tiene definida su superficie de toque, y los toques fuera de ella no
                son válidos. La equipación electrónica distingue los toques dentro de la superficie
                (válidos) de los externos (no válidos), iluminando luces de colores diferentes
                para cada caso. El árbitro interpreta estas señales dentro del contexto de las
                convenciones.
              </p>
            </RevealSection>
          </div>

          <aside className="lg:col-span-4">
            <RevealSection delay={0.3} direction="right">
              <div className="sticky top-32 flex flex-col gap-6">
                <div className="border border-[#1c1b18] p-8">
                  <p className="label-editorial mb-6">Comandos del árbitro</p>
                  <div className="flex flex-col gap-4">
                    {[
                      { fr: 'En garde', es: 'En guardia' },
                      { fr: 'Prêts?', es: '¿Listos?' },
                      { fr: 'Allez', es: '¡Adelante!' },
                      { fr: 'Halt', es: '¡Alto!' },
                      { fr: 'À droite / à gauche', es: 'A la derecha / a la izquierda' },
                    ].map((cmd) => (
                      <div key={cmd.fr} className="border-b border-[#1c1b18] pb-3 last:border-0 last:pb-0">
                        <p className="font-serif italic text-[#b8963e]">{cmd.fr}</p>
                        <p className="text-[#5e5c58] text-sm mt-0.5">{cmd.es}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border border-[#1c1b18] p-8">
                  <p className="label-editorial mb-4">Formato de competencia</p>
                  <div className="flex flex-col gap-3 text-sm text-[#9a9690]">
                    <p>Fase de grupos: combates a 5 toques / 4 minutos</p>
                    <p>Eliminación directa: combates a 15 toques / 3 períodos de 3 minutos</p>
                    <p>Tiempo extra: 1 minuto con punto de prioridad</p>
                  </div>
                </div>
              </div>
            </RevealSection>
          </aside>
        </div>
      </article>
    </PageLayout>
  )
}
