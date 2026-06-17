const words = [
  'Precisión',
  'Velocidad',
  'Estrategia',
  'Disciplina',
  'Elegancia',
  'Combate',
  'Foco',
  'Reflexión',
  'Técnica',
  'Movimiento',
  'Precisión',
  'Velocidad',
  'Estrategia',
  'Disciplina',
  'Elegancia',
  'Combate',
  'Foco',
  'Reflexión',
  'Técnica',
  'Movimiento',
]

export default function HomeMarquee() {
  return (
    <div className="overflow-hidden border-y border-[#1c1b18] py-5 bg-[#080808]">
      <div className="flex whitespace-nowrap marquee-track">
        {words.map((word, i) => (
          <span key={i} className="flex items-center">
            <span className="font-serif italic text-[#5e5c58] text-2xl md:text-3xl px-8">
              {word}
            </span>
            <span className="text-[#b8963e] text-xs">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
