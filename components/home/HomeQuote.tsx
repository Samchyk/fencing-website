import RevealSection from '@/components/RevealSection'

export default function HomeQuote() {
  return (
    <section className="py-32 md:py-48 overflow-hidden relative">
      {/* Decorative background number */}
      <div
        className="absolute -right-8 top-1/2 -translate-y-1/2 font-serif text-[#0e0d0b] leading-none select-none pointer-events-none"
        style={{ fontSize: 'clamp(12rem, 30vw, 36rem)' }}
        aria-hidden
      >
        02
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        <RevealSection>
          <p className="label-editorial mb-10">Filosofía</p>
        </RevealSection>
        <RevealSection delay={0.1}>
          <blockquote className="font-serif font-light text-[#e8e3d8] leading-tight max-w-4xl"
            style={{ fontSize: 'clamp(2rem, 5vw, 4.5rem)' }}>
            &ldquo;La esgrima enseña que la victoria no se alcanza con la fuerza bruta, sino con la
            <em className="text-[#b8963e] italic"> inteligencia</em> del movimiento.&rdquo;
          </blockquote>
        </RevealSection>
        <RevealSection delay={0.2}>
          <div className="mt-10 flex items-center gap-4">
            <div className="w-10 h-px bg-[#b8963e]" />
            <p className="text-[#5e5c58] text-sm italic font-serif">Principio clásico de la esgrima</p>
          </div>
        </RevealSection>
      </div>
    </section>
  )
}
