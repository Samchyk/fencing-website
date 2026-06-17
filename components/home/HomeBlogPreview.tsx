import Link from 'next/link'
import RevealSection from '@/components/RevealSection'
import { blogPosts } from '@/lib/blog-data'

export default function HomeBlogPreview() {
  const featured = blogPosts.slice(0, 3)

  return (
    <section className="py-20 md:py-32 border-t border-[#1c1b18]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <RevealSection>
          <div className="flex items-center justify-between gap-6 mb-16">
            <div className="flex items-center gap-6">
              <p className="label-editorial">Blog editorial</p>
              <div className="w-12 h-px bg-[#1c1b18]" />
            </div>
            <Link
              href="/blog"
              className="label-editorial text-[#5e5c58] hover:text-[#b8963e] transition-colors hidden md:block link-underline"
            >
              Ver todo el blog
            </Link>
          </div>
        </RevealSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((post, i) => (
            <RevealSection key={post.slug} delay={i * 0.12}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex flex-col gap-4 border-b border-[#1c1b18] pb-8 hover:border-[#b8963e]/40 transition-colors duration-300"
              >
                <p className="label-editorial text-[#3a3836]">{post.category}</p>
                <h3 className="font-serif font-light text-[#e8e3d8] group-hover:text-[#b8963e] transition-colors duration-300 leading-snug"
                  style={{ fontSize: 'clamp(1.2rem, 2.5vw, 1.7rem)' }}>
                  {post.title}
                </h3>
                <p className="text-[#5e5c58] text-sm leading-relaxed flex-1">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-3 mt-2">
                  <span className="label-editorial text-[#5e5c58] group-hover:text-[#b8963e] transition-colors">
                    Leer
                  </span>
                  <span className="block w-5 h-px bg-[#b8963e] group-hover:w-8 transition-all duration-500" />
                </div>
              </Link>
            </RevealSection>
          ))}
        </div>

        <div className="mt-10 md:hidden">
          <Link href="/blog" className="label-editorial text-[#5e5c58] hover:text-[#b8963e] transition-colors">
            Ver todo el blog →
          </Link>
        </div>
      </div>
    </section>
  )
}
