import type { Metadata } from 'next'
import Image from 'next/image'
import PageLayout from '@/components/PageLayout'
import PageHero from '@/components/PageHero'
import RevealSection from '@/components/RevealSection'

export const metadata: Metadata = {
  title: 'Historia de la esgrima en Argentina',
  description:
    'La historia de la esgrima en Argentina: sus orígenes, evolución y consolidación como disciplina deportiva.',
}

const periods = [
  {
    label: 'Orígenes',
    title: 'Los primeros maestros',
    content: `La esgrima llegó a Argentina junto con las corrientes migratorias europeas del siglo XIX. Los primeros instructores —principalmente italianos, franceses y españoles— trajeron sus escuelas y tradiciones pedagógicas a un territorio que aún estaba construyendo sus instituciones deportivas. Los primeros clubes y escuelas de esgrima se establecieron en Buenos Aires, donde la comunidad de inmigrantes europeos encontraba en el deporte una manera de mantener sus tradiciones culturales.`,
  },
  {
    label: 'Consolidación',
    title: 'La esgrima se institucionaliza',
    content: `La consolidación institucional de la esgrima argentina fue un proceso gradual que involucró la creación de estructuras formales de competencia, la homogeneización de reglas y la formación de una comunidad de practicantes con identidad propia. Las escuelas de esgrima de las grandes ciudades comenzaron a generar campeones locales y a participar en encuentros internacionales que medían el nivel del deporte nacional frente al resto del mundo.`,
  },
  {
    label: 'Desarrollo',
    title: 'La expansión al interior',
    content: `Lo que comenzó como un deporte de élite urbana fue expandiéndose hacia el interior del país. Los clubes atléticos y sociales de provincias incorporaron la esgrima como parte de su oferta deportiva, y la estructura de competencia se amplió para incluir torneaos regionales y provinciales que comenzaron a generar talentos fuera de los grandes centros urbanos.`,
  },
  {
    label: 'Hoy',
    title: 'Una disciplina en crecimiento',
    content: `La esgrima argentina contemporánea es un ecosistema de clubes, escuelas y programas formativos distribuidos a lo largo del país. El deporte ha ganado practicantes en todas las edades y ha desarrollado una estructura de competencia que incluye categorías desde los más jóvenes hasta los veteranos. El desafío permanente es sostener el crecimiento con una infraestructura que lo acompañe y con programas de formación de instructores que garanticen la calidad en todo el territorio.`,
  },
]

export default function HistoriaPage() {
  return (
    <PageLayout>
      <PageHero
        label="Historia"
        title="La esgrima"
        titleItalic="en Argentina"
        subtitle="Un recorrido por el desarrollo de la esgrima en el país, desde sus primeros maestros europeos hasta la disciplina contemporánea."
      />

      {/* Hero image */}
      <div className="relative h-[50vh] max-h-[600px] overflow-hidden mb-20">
        <Image
          src="/images/history.png"
          alt="Imagen histórica de la esgrima argentina"
          fill
          className="object-cover object-center opacity-70"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/60 to-transparent" />
      </div>

      <article className="max-w-7xl mx-auto px-6 md:px-10 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 flex flex-col gap-20">
            {periods.map((period, i) => (
              <RevealSection key={period.label} delay={i * 0.1}>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  <div className="md:col-span-3">
                    <p className="label-editorial mb-2">{period.label}</p>
                    <div className="w-8 h-px bg-[#b8963e]" />
                  </div>
                  <div className="md:col-span-9">
                    <h2 className="font-serif font-light text-[#e8e3d8] mb-5 leading-tight"
                      style={{ fontSize: 'clamp(1.6rem, 3vw, 2.5rem)' }}>
                      {period.title}
                    </h2>
                    <p className="text-[#9a9690] leading-relaxed text-[1.05rem]">
                      {period.content}
                    </p>
                  </div>
                </div>
                {i < periods.length - 1 && (
                  <div className="mt-10 w-full h-px bg-[#1c1b18]" />
                )}
              </RevealSection>
            ))}
          </div>

          <aside className="lg:col-span-4">
            <RevealSection delay={0.3} direction="right">
              <div className="sticky top-32">
                <div className="border border-[#1c1b18] p-8">
                  <p className="label-editorial mb-6">Contexto global</p>
                  <p className="text-[#9a9690] text-sm leading-relaxed mb-6">
                    La esgrima moderna como deporte tiene sus raíces en los métodos de combate europeos medievales y renacentistas. En el siglo XIX, las principales escuelas nacionales —italiana, francesa, española y alemana— codificaron sus técnicas y comenzaron a competir entre sí, sentando las bases del deporte olímpico.
                  </p>
                  <p className="text-[#9a9690] text-sm leading-relaxed">
                    Argentina recibió este legado a través de sus vínculos con Europa y fue construyendo su propia tradición sobre esas bases, adaptándola al contexto local con características propias.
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
