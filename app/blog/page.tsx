import type { Metadata } from 'next'
import PageLayout from '@/components/PageLayout'
import PageHero from '@/components/PageHero'
import RevealSection from '@/components/RevealSection'
import { blogPosts } from '@/lib/blog-data'
import Link from 'next/link'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Artículos editoriales sobre esgrima: técnica, historia, táctica, preparación mental y cultura del deporte en Argentina.',
}

const categories = ['Todos', 'Técnica', 'Táctica', 'Historia', 'Cultura', 'Reglamento', 'Preparación']

export default function BlogPage() {
  const featured = blogPosts[0]
  const rest = blogPosts.slice(1)

  return (
    <PageLayout>
      <PageHero
        label="Blog editorial"
        title="Artículos"
        titleItalic="& Análisis"
        subtitle="Reflexiones sobre la técnica, la historia y la cultura de la esgrima argentina."
      />

      {/* Featured article */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-24">
        <RevealSection>
          <p className="label-editorial mb-8">Artículo destacado</p>
        </RevealSection>

        <RevealSection delay={0.1}>
          <Link
            href={`/blog/${featured.slug}`}
            className="group block"
          >
            <div className="grid md:grid-cols-2 gap-0 border border-[#1c1b18] hover:border-[#b8963e]/40 transition-colors duration-500">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src="/images/blog-cover.png"
                  alt={featured.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#080808]/40" />
              </div>

              <div className="p-10 md:p-14 flex flex-col justify-between bg-[#0d0c0a]">
                <div>
                  <span className="label-editorial text-[#b8963e] block mb-6">{featured.category}</span>
                  <h2 className="font-serif text-[clamp(1.8rem,3.5vw,3rem)] font-light text-[#e8e3d8] leading-tight mb-6 group-hover:text-[#b8963e] transition-colors duration-300">
                    {featured.title}
                  </h2>
                  <p className="text-[#9a9690] text-sm leading-relaxed">
                    {featured.excerpt}
                  </p>
                </div>

                <div className="mt-10 flex items-center gap-3 label-editorial text-[#e8e3d8] group-hover:text-[#b8963e] transition-colors duration-200">
                  Leer artículo
                  <span className="block w-8 h-px bg-[#b8963e] group-hover:w-14 transition-all duration-500" />
                </div>
              </div>
            </div>
          </Link>
        </RevealSection>
      </section>

      {/* All articles grid */}
      <section className="border-t border-[#1c1b18] py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <RevealSection>
            <p className="label-editorial mb-12">Todos los artículos</p>
          </RevealSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#1c1b18]">
            {rest.map((post, i) => (
              <RevealSection key={post.slug} delay={i * 0.07}>
                <Link href={`/blog/${post.slug}`} className="group block bg-[#080808] hover:bg-[#0d0c0a] transition-colors duration-300 h-full p-8">
                  <span className="label-editorial text-[#b8963e] block mb-4 text-[0.6rem]">
                    {post.category}
                  </span>
                  <h3 className="font-serif text-[1.25rem] font-light text-[#e8e3d8] leading-snug mb-4 group-hover:text-[#b8963e] transition-colors duration-300">
                    {post.title}
                  </h3>
                  <p className="text-[#5e5c58] text-sm leading-relaxed mb-8">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-2 label-editorial text-[0.6rem] text-[#3a3836] group-hover:text-[#b8963e] transition-colors duration-200">
                    Leer
                    <span className="block w-4 h-px bg-[#3a3836] group-hover:bg-[#b8963e] group-hover:w-8 transition-all duration-500" />
                  </div>
                </Link>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
