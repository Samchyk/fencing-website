import type { Metadata } from 'next'
import PageLayout from '@/components/PageLayout'
import PageHero from '@/components/PageHero'
import RevealSection from '@/components/RevealSection'

export const metadata: Metadata = {
  title: 'Nosotros',
  description:
    'Quiénes somos y por qué construimos Argentina Esgrima. Un proyecto editorial dedicado a la difusión de este deporte en el país.',
}

export default function NosotrosPage() {
  return (
    <PageLayout>
      <PageHero
        label="El proyecto"
        title="Sobre"
        titleItalic="nosotros"
        subtitle="Argentina Esgrima es una plataforma educativa e informativa dedicada a difundir la esgrima en el país."
      />

      {/* Mission */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-24">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-7">
            <RevealSection>
              <p className="label-editorial mb-6">Nuestra misión</p>
              <div className="prose-esgrima">
                <p>
                  Argentina Esgrima nació de una convicción simple: la esgrima merece más visibilidad en Argentina. Es un deporte de alto nivel técnico, con una historia rica y con una comunidad apasionada que no siempre tiene acceso a recursos educativos de calidad en español.
                </p>
                <p>
                  Esta plataforma es un proyecto editorial, no comercial. No vendemos equipamiento ni representamos a ningún club o federación. Nuestro único objetivo es crear contenido riguroso, bien escrito y visualmente cuidado sobre este deporte.
                </p>
                <p>
                  Cada artículo, cada página técnica, cada entrada del blog está escrita con el mismo criterio: ser útil para alguien que quiere entender la esgrima mejor, ya sea un principiante curioso o un esgrimista de años que quiere ver su disciplina desde otro ángulo.
                </p>
              </div>
            </RevealSection>
          </div>

          <div className="md:col-span-4 md:col-start-9">
            <RevealSection direction="right" delay={0.15}>
              <div className="border border-[#1c1b18] p-8">
                <p className="label-editorial mb-6">El proyecto en números</p>
                <div className="flex flex-col gap-6">
                  {[
                    { value: '15+', label: 'Páginas de contenido' },
                    { value: '8', label: 'Artículos editoriales' },
                    { value: '3', label: 'Armas cubiertas en profundidad' },
                    { value: '100%', label: 'Contenido en español rioplatense' },
                  ].map((stat) => (
                    <div key={stat.label} className="border-b border-[#1c1b18] pb-6 last:border-0 last:pb-0">
                      <div className="font-serif text-[2rem] font-light text-[#b8963e] leading-none mb-1">
                        {stat.value}
                      </div>
                      <p className="label-editorial text-[#5e5c58] text-[0.6rem]">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-t border-[#1c1b18] py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <RevealSection>
            <p className="label-editorial mb-12">Lo que guía nuestro trabajo</p>
          </RevealSection>

          <div className="grid md:grid-cols-3 gap-px bg-[#1c1b18]">
            {[
              {
                title: 'Rigor',
                body: 'La información sobre esgrima en español es frecuentemente superficial o imprecisa. Nos comprometemos a verificar los datos, consultar fuentes primarias y no simplificar a expensas de la exactitud.',
              },
              {
                title: 'Claridad',
                body: 'El rigor no tiene que ser aburrido. Queremos que cada texto sea claro, bien construido y con una perspectiva propia. La esgrima tiene suficiente profundidad como para generar escritura interesante.',
              },
              {
                title: 'Respeto',
                body: 'Escribimos sobre una disciplina con siglos de tradición y miles de practicantes en Argentina que la viven con seriedad. Ese respeto guía tanto el tono como los contenidos.',
              },
            ].map((value, i) => (
              <RevealSection key={value.title} delay={i * 0.1}>
                <div className="bg-[#080808] p-10 h-full hover:bg-[#0d0c0a] transition-colors duration-300">
                  <div className="w-8 h-px bg-[#b8963e] mb-6" />
                  <h3 className="font-serif text-[1.5rem] font-light text-[#e8e3d8] mb-4">{value.title}</h3>
                  <p className="text-[#9a9690] text-sm leading-relaxed">{value.body}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-24" id="contacto">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <RevealSection>
              <p className="label-editorial mb-6">Contacto</p>
              <h2 className="font-serif text-[clamp(2rem,5vw,4rem)] font-light text-[#e8e3d8] leading-none mb-8">
                Escribinos
              </h2>
              <div className="prose-esgrima">
                <p>
                  Si tenés correcciones sobre el contenido, sugerencias de temas, o simplemente querés decir algo, podés escribirnos. Leemos todos los mensajes.
                </p>
                <p>
                  También estamos interesados en colaboraciones con clubes, maestros o esgrimistas que quieran contribuir contenido de calidad sobre la práctica en Argentina.
                </p>
              </div>
            </RevealSection>

            <RevealSection direction="right" delay={0.15}>
              <div className="border border-[#1c1b18] p-10">
                <div className="flex flex-col gap-8">
                  <div>
                    <p className="label-editorial text-[#5e5c58] mb-2">Correo electrónico</p>
                    <a
                      href="mailto:info@argentinaesgrima.com"
                      className="font-serif text-[1.4rem] font-light text-[#e8e3d8] hover:text-[#b8963e] transition-colors duration-200"
                    >
                      info@argentinaesgrima.com
                    </a>
                  </div>

                  <div className="border-t border-[#1c1b18] pt-8">
                    <p className="label-editorial text-[#5e5c58] mb-2">Colaboraciones</p>
                    <a
                      href="mailto:colaboraciones@argentinaesgrima.com"
                      className="font-serif text-[1.4rem] font-light text-[#e8e3d8] hover:text-[#b8963e] transition-colors duration-200"
                    >
                      colaboraciones@argentinaesgrima.com
                    </a>
                  </div>

                  <div className="border-t border-[#1c1b18] pt-8">
                    <p className="text-[#5e5c58] text-xs leading-relaxed">
                      Argentina Esgrima es un proyecto independiente sin fines de lucro. No respondemos consultas sobre equipamiento, inscripción a clubes ni asesoramiento médico.
                    </p>
                  </div>
                </div>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
