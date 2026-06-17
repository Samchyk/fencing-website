import type { Metadata } from 'next'
import PageLayout from '@/components/PageLayout'
import PageHero from '@/components/PageHero'
import RevealSection from '@/components/RevealSection'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Política de Cookies',
  description: 'Política de cookies de Argentina Esgrima. Qué cookies utilizamos y cómo podés gestionarlas.',
}

const cookieTypes = [
  {
    type: 'Cookies estrictamente necesarias',
    purpose: 'Permiten el funcionamiento básico del sitio: navegación, seguridad y continuidad de la sesión. No pueden ser desactivadas sin afectar el funcionamiento del sitio.',
    duration: 'Sesión / hasta 12 meses',
    thirdParty: 'No',
  },
  {
    type: 'Cookie de preferencia de cookies',
    purpose: 'Recuerda la elección que realizaste sobre la aceptación de cookies para no volver a mostrarte el banner en visitas futuras.',
    duration: 'Hasta 12 meses',
    thirdParty: 'No',
  },
  {
    type: 'Cookies de análisis (opcionales)',
    purpose: 'Si las aceptaste, estas cookies nos permiten entender cómo los usuarios interactúan con el sitio en términos agregados y anónimos.',
    duration: 'Hasta 24 meses',
    thirdParty: 'Posibles terceros',
  },
]

export default function CookiesPage() {
  return (
    <PageLayout>
      <PageHero
        label="Legal"
        title="Política de"
        titleItalic="Cookies"
      />

      <section className="max-w-4xl mx-auto px-6 md:px-10 pb-32">
        <RevealSection>
          <div className="prose-esgrima">
            <h2>¿Qué son las cookies?</h2>
            <p>
              Las cookies son pequeños archivos de texto que los sitios web almacenan en el navegador del usuario. Sirven para recordar preferencias, mantener sesiones activas, analizar el comportamiento de navegación y otras funciones.
            </p>

            <h2>Cookies que utilizamos</h2>
            <p>
              Argentina Esgrima utiliza un conjunto mínimo de cookies, mayoritariamente de carácter técnico y estrictamente necesario. A continuación se describe cada tipo:
            </p>
          </div>
        </RevealSection>

        <RevealSection delay={0.1}>
          <div className="my-12 flex flex-col gap-px bg-[#1c1b18]">
            {cookieTypes.map((cookie) => (
              <div key={cookie.type} className="bg-[#080808] p-8 hover:bg-[#0d0c0a] transition-colors duration-300">
                <h3 className="font-serif text-[1.2rem] font-light text-[#e8e3d8] mb-4">{cookie.type}</h3>
                <p className="text-[#9a9690] text-sm leading-relaxed mb-6">{cookie.purpose}</p>
                <div className="flex gap-8">
                  <div>
                    <p className="label-editorial text-[#5e5c58] text-[0.58rem] mb-1">Duración</p>
                    <p className="text-[#9a9690] text-xs">{cookie.duration}</p>
                  </div>
                  <div>
                    <p className="label-editorial text-[#5e5c58] text-[0.58rem] mb-1">Terceros</p>
                    <p className="text-[#9a9690] text-xs">{cookie.thirdParty}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </RevealSection>

        <RevealSection delay={0.15}>
          <div className="prose-esgrima">
            <h2>Cómo gestionar las cookies</h2>
            <p>
              Al ingresar al sitio por primera vez, se te mostrará un banner que te permite aceptar todas las cookies o continuar solo con las estrictamente necesarias.
            </p>
            <p>
              Además de esta opción, podés gestionar o eliminar las cookies directamente desde la configuración de tu navegador. A continuación, enlaces a las instrucciones de los navegadores más utilizados:
            </p>
            <ul>
              <li>Google Chrome: Configuración &gt; Privacidad y seguridad &gt; Cookies y otros datos de sitios</li>
              <li>Mozilla Firefox: Opciones &gt; Privacidad y seguridad &gt; Cookies y datos del sitio</li>
              <li>Safari: Preferencias &gt; Privacidad</li>
              <li>Microsoft Edge: Configuración &gt; Privacidad, búsqueda y servicios</li>
            </ul>
            <p>
              Tené en cuenta que deshabilitar todas las cookies puede afectar el funcionamiento de este y otros sitios web.
            </p>

            <h2>Cookies de terceros</h2>
            <p>
              En caso de que el sitio utilice servicios de terceros que impliquen cookies (como análisis de tráfico), estas estarán sujetas a las políticas de privacidad de dichos terceros. Te recomendamos consultar las políticas correspondientes.
            </p>

            <h2>Modificaciones</h2>
            <p>
              Esta política puede ser actualizada para reflejar cambios en el uso de cookies o en la legislación aplicable. La fecha de última actualización se indica al inicio del documento.
            </p>

            <h2>Más información</h2>
            <p>
              Para consultas sobre cookies o privacidad, podés contactarnos en{' '}
              <a href="mailto:info@argentinaesgrima.com" className="text-[#b8963e] hover:text-[#d4af6a] transition-colors">
                info@argentinaesgrima.com
              </a>.
              Consultá también nuestra{' '}
              <Link href="/politica-de-privacidad" className="text-[#b8963e] hover:text-[#d4af6a] transition-colors">
                Política de Privacidad
              </Link>.
            </p>
          </div>
        </RevealSection>
      </section>
    </PageLayout>
  )
}
