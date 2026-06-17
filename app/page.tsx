import PageLayout from '@/components/PageLayout'
import HomeHero from '@/components/home/HomeHero'
import HomeMarquee from '@/components/home/HomeMarquee'
import HomeWhat from '@/components/home/HomeWhat'
import HomeDisciplines from '@/components/home/HomeDisciplines'
import HomeQuote from '@/components/home/HomeQuote'
import HomePreviewGrid from '@/components/home/HomePreviewGrid'
import HomeBlogPreview from '@/components/home/HomeBlogPreview'

export default function HomePage() {
  return (
    <PageLayout>
      <HomeHero />
      <HomeMarquee />
      <HomeWhat />
      <HomeDisciplines />
      <HomeQuote />
      <HomePreviewGrid />
      <HomeBlogPreview />
    </PageLayout>
  )
}
