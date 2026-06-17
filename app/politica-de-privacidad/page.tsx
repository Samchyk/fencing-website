import type { Metadata } from "next";
import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";
import RevealSection from "@/components/RevealSection";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description:
    "Política de privacidad de Argentina Esgrima. Cómo tratamos los datos personales de nuestros visitantes.",
};

export default function PrivacyPage() {
  return (
    <PageLayout>
      <PageHero label="Legal" title="Política de" titleItalic="Privacidad" />

      <section className="max-w-4xl mx-auto px-6 md:px-10 pb-32">
        <RevealSection>
          <div className="prose-esgrima">
            <h2>1. Identificación del responsable</h2>
            <p>
              El sitio web Argentina Esgrima (en adelante, &ldquo;el
              Sitio&rdquo;), accesible en argentinaesgrima.com, es operado como
              un proyecto educativo e informativo sin fines de lucro. Para
              consultas relacionadas con el tratamiento de datos personales,
              podés contactarnos en{" "}
              <a
                href="mailto:info@argentinaesgrima.com"
                className="text-[#b8963e] hover:text-[#d4af6a] transition-colors"
              >
                info@argentinaesgrima.com
              </a>
              .
            </p>

            <h2>2. Datos que recopilamos</h2>
            <p>
              Argentina Esgrima es un sitio de contenido informativo. No
              ofrecemos sistemas de registro de usuarios, formularios de
              suscripción ni áreas privadas. En consecuencia, no recopilamos
              datos personales de forma activa.
            </p>
            <p>
              De manera automática y técnicamente necesaria para el
              funcionamiento del sitio, los servidores pueden registrar
              información estándar de acceso: dirección IP, tipo de navegador,
              sistema operativo, página de referencia, fecha y hora de la
              visita, y páginas visitadas. Estos datos son registros de servidor
              estándar y no son utilizados para identificar personas físicas.
            </p>

            <h2>3. Cookies</h2>
            <p>
              El Sitio utiliza cookies estrictamente necesarias para su
              funcionamiento. Para información detallada sobre el uso de
              cookies, consultá nuestra{" "}
              <Link
                href="/politica-de-cookies"
                className="text-[#b8963e] hover:text-[#d4af6a] transition-colors"
              >
                Política de Cookies
              </Link>
              .
            </p>

            <h2>4. Finalidad del tratamiento</h2>
            <p>
              Los datos técnicos de acceso registrados automáticamente tienen
              como única finalidad el mantenimiento y la seguridad del sitio. No
              son utilizados con fines comerciales, de marketing ni son
              compartidos con terceros para estos fines.
            </p>

            <h2>5. Base legal del tratamiento</h2>
            <p>
              El tratamiento de los datos técnicos de acceso se basa en el
              interés legítimo del responsable en garantizar la seguridad y el
              correcto funcionamiento del sitio web.
            </p>

            <h2>6. Destinatarios de los datos</h2>
            <p>
              El Sitio utiliza servicios de infraestructura y alojamiento de
              terceros para su operación. Estos proveedores actúan como
              encargados del tratamiento y procesan los datos técnicos de acceso
              únicamente bajo las instrucciones del responsable y de acuerdo con
              sus propias políticas de privacidad.
            </p>

            <h2>7. Plazos de conservación</h2>
            <p>
              Los registros técnicos de acceso al servidor son conservados
              durante el período mínimo necesario para los fines de seguridad y
              funcionamiento, generalmente no más de 90 días.
            </p>

            <h2>8. Derechos de los usuarios</h2>
            <p>
              En la medida en que corresponda según la legislación aplicable,
              los usuarios tienen derecho a acceder, rectificar, suprimir y
              oponerse al tratamiento de sus datos personales. Para ejercer
              estos derechos, podés contactarnos en{" "}
              <a
                href="mailto:info@argentinaesgrima.com"
                className="text-[#b8963e] hover:text-[#d4af6a] transition-colors"
              >
                info@argentinaesgrima.com
              </a>
              .
            </p>

            <h2>9. Seguridad</h2>
            <p>
              Adoptamos medidas técnicas y organizativas razonables para
              proteger los datos que registramos contra acceso no autorizado,
              pérdida o alteración.
            </p>

            <h2>10. Modificaciones</h2>
            <p>
              Esta política puede ser actualizada ocasionalmente para reflejar
              cambios en nuestras prácticas o en la legislación aplicable. La
              fecha de última actualización se indica al inicio de este
              documento. El uso continuado del sitio después de cualquier
              modificación implica la aceptación de la política actualizada.
            </p>

            <h2>11. Contacto</h2>
            <p>
              Para cualquier consulta relacionada con esta Política de
              Privacidad, podés escribirnos a{" "}
              <a
                href="mailto:info@argentinaesgrima.com"
                className="text-[#b8963e] hover:text-[#d4af6a] transition-colors"
              >
                info@argentinaesgrima.com
              </a>
              .
            </p>
          </div>
        </RevealSection>
      </section>
    </PageLayout>
  );
}
