import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import SocialProof from '@/components/SocialProof'
import HowItWorks from '@/components/HowItWorks'
import Portfolio from '@/components/Portfolio'
import Pricing from '@/components/Pricing'
import FAQ from '@/components/FAQ'
import LeadMagnet from '@/components/LeadMagnet'
import Footer from '@/components/Footer'

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  return (
    <main>
      <Nav locale={locale} />
      <Hero />
      <SocialProof />
      <HowItWorks />
      <Portfolio />
      <Pricing />
      <FAQ />
      <LeadMagnet />
      <Footer locale={locale} />
    </main>
  )
}
