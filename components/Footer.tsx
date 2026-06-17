import Link from 'next/link'

const footerSections = [
  {
    title: 'Disciplina',
    links: [
      { href: '/que-es-la-esgrima', label: 'Qué es la esgrima' },
      { href: '/modalidades', label: 'Modalidades' },
      { href: '/historia', label: 'Historia en Argentina' },
      { href: '/curiosidades', label: 'Curiosidades' },
    ],
  },
  {
    title: 'Práctica',
    links: [
      { href: '/tecnicas-y-entrenamiento', label: 'Técnicas y entrenamiento' },
      { href: '/equipamiento', label: 'Equipamiento' },
      { href: '/reglas', label: 'Reglas de combate' },
      { href: '/guia-principiantes', label: 'Guía para principiantes' },
    ],
  },
  {
    title: 'Conocimiento',
    links: [
      { href: '/estrategia', label: 'Estrategia y mente' },
      { href: '/blog', label: 'Blog editorial' },
      { href: '/nosotros', label: 'Sobre nosotros' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/politica-de-privacidad', label: 'Política de privacidad' },
      { href: '/politica-de-cookies', label: 'Política de cookies' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-[#1c1b18] pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Top: wordmark + tagline */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10 mb-16 pb-16 border-b border-[#1c1b18]">
          <div>
            <div className="font-serif text-[3rem] md:text-[5rem] font-light leading-none text-[#e8e3d8] mb-4">
              Argentina<br />
              <span className="text-[#b8963e] italic">Esgrima</span>
            </div>
            <p className="text-[#5e5c58] text-sm max-w-xs leading-relaxed">
              Plataforma educativa sobre el arte del combate de precisión en Argentina.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <p className="label-editorial mb-1">Contacto</p>
            <a
              href="mailto:info@argentinaesgrima.com"
              className="text-[#9a9690] text-sm hover:text-[#b8963e] transition-colors duration-200 link-underline"
            >
              info@argentinaesgrima.com
            </a>
          </div>
        </div>

        {/* Nav grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          {footerSections.map((section) => (
            <div key={section.title}>
              <p className="label-editorial mb-5">{section.title}</p>
              <ul className="flex flex-col gap-3">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[#5e5c58] text-sm hover:text-[#e8e3d8] transition-colors duration-200 link-underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pt-6 border-t border-[#1c1b18]">
          <p className="text-[#3a3836] text-xs tracking-widest uppercase">
            Argentina Esgrima — argentinaesgrima.com
          </p>
          <p className="text-[#3a3836] text-xs">
            Contenido educativo e informativo. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
