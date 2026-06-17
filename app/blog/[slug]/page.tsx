import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import PageLayout from '@/components/PageLayout'
import RevealSection from '@/components/RevealSection'
import { blogPosts } from '@/lib/blog-data'
import Link from 'next/link'

interface BlogPostPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
    },
  }
}

function renderContent(content: string) {
  const lines = content.trim().split('\n')
  const elements: React.ReactNode[] = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i].trim()

    if (line.startsWith('## ')) {
      elements.push(
        <h2 key={i} className="font-serif text-[clamp(1.6rem,3vw,2.4rem)] font-light text-[#e8e3d8] mt-12 mb-4 italic">
          {line.replace('## ', '')}
        </h2>
      )
    } else if (line.startsWith('## ')) {
      elements.push(
        <h3 key={i} className="font-serif text-[1.3rem] font-light text-[#e8e3d8] mt-8 mb-3">
          {line.replace('### ', '')}
        </h3>
      )
    } else if (line.startsWith('- ')) {
      const items: string[] = []
      while (i < lines.length && lines[i].trim().startsWith('- ')) {
        items.push(lines[i].trim().replace('- ', ''))
        i++
      }
      elements.push(
        <ul key={`ul-${i}`} className="my-4 flex flex-col gap-2">
          {items.map((item, j) => (
            <li key={j} className="flex items-start gap-3 text-[#9a9690] text-base leading-relaxed">
              <span className="text-[#b8963e] flex-shrink-0 mt-1">—</span>
              {item}
            </li>
          ))}
        </ul>
      )
      continue
    } else if (line.length > 0) {
      // Handle italic with *text*
      const rendered = line.replace(/\*(.*?)\*/g, '<em>$1</em>')
      elements.push(
        <p
          key={i}
          className="text-[#9a9690] text-[1.0625rem] leading-[1.85] mt-5"
          dangerouslySetInnerHTML={{ __html: rendered }}
        />
      )
    }
    i++
  }

  return elements
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) notFound()

  const currentIndex = blogPosts.findIndex((p) => p.slug === slug)
  const related = blogPosts.filter((_, i) => i !== currentIndex).slice(0, 3)

  return (
    <PageLayout>
      {/* Article hero */}
      <section className="relative pt-40 pb-16 md:pt-52 md:pb-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute top-0 right-0 w-[1px] h-full opacity-20"
            style={{ background: 'linear-gradient(to bottom, #b8963e, transparent)' }}
          />
        </div>

        <div className="max-w-4xl mx-auto px-6 md:px-10">
          <div className="flex items-center gap-4 mb-8">
            <Link href="/blog" className="label-editorial text-[#5e5c58] hover:text-[#b8963e] transition-colors duration-200">
              Blog
            </Link>
            <span className="text-[#3a3836] text-xs">/</span>
            <span className="label-editorial text-[#b8963e]">{post.category}</span>
          </div>

          <RevealSection>
            <h1
              className="font-serif font-light text-[#e8e3d8] leading-tight mb-8"
              style={{ fontSize: 'clamp(2.2rem, 6vw, 5rem)' }}
            >
              {post.title}
            </h1>
          </RevealSection>

          <RevealSection delay={0.2}>
            <p className="text-[#9a9690] text-lg leading-relaxed max-w-2xl">
              {post.excerpt}
            </p>
          </RevealSection>

          <RevealSection delay={0.35}>
            <div className="mt-10 h-px w-16 bg-[#b8963e]" />
          </RevealSection>
        </div>
      </section>

      {/* Article body */}
      <article className="max-w-4xl mx-auto px-6 md:px-10 pb-24">
        <RevealSection>
          <div className="border-l-2 border-[#1c1b18] pl-8 md:pl-12">
            {renderContent(post.content)}
          </div>
        </RevealSection>
      </article>

      {/* Related posts */}
      <section className="border-t border-[#1c1b18] py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <RevealSection>
            <p className="label-editorial mb-12">Más artículos</p>
          </RevealSection>

          <div className="grid md:grid-cols-3 gap-px bg-[#1c1b18]">
            {related.map((relPost, i) => (
              <RevealSection key={relPost.slug} delay={i * 0.08}>
                <Link
                  href={`/blog/${relPost.slug}`}
                  className="group block bg-[#080808] hover:bg-[#0d0c0a] transition-colors duration-300 p-8 h-full"
                >
                  <span className="label-editorial text-[#b8963e] block mb-4 text-[0.6rem]">
                    {relPost.category}
                  </span>
                  <h3 className="font-serif text-[1.2rem] font-light text-[#e8e3d8] leading-snug mb-4 group-hover:text-[#b8963e] transition-colors duration-300">
                    {relPost.title}
                  </h3>
                  <p className="text-[#5e5c58] text-sm leading-relaxed mb-6">
                    {relPost.excerpt}
                  </p>
                  <div className="flex items-center gap-2 label-editorial text-[0.6rem] text-[#3a3836] group-hover:text-[#b8963e] transition-colors duration-200">
                    Leer
                    <span className="block w-4 h-px bg-[#3a3836] group-hover:bg-[#b8963e] group-hover:w-8 transition-all duration-500" />
                  </div>
                </Link>
              </RevealSection>
            ))}
          </div>

          <RevealSection delay={0.3}>
            <div className="mt-12">
              <Link
                href="/blog"
                className="inline-flex items-center gap-4 label-editorial text-[#e8e3d8] hover:text-[#b8963e] transition-colors duration-200 group"
              >
                <span className="block w-8 h-px bg-[#b8963e] group-hover:w-14 transition-all duration-500" />
                Ver todos los artículos
              </Link>
            </div>
          </RevealSection>
        </div>
      </section>
    </PageLayout>
  )
}
