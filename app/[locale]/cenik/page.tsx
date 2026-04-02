import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import Nav from '@/components/Nav'
import Pricing from '@/components/Pricing'
import FAQ from '@/components/FAQ'
import LeadMagnet from '@/components/LeadMagnet'
import Footer from '@/components/Footer'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'pricing' })
  return {
    title: t('title'),
    description: t('sub'),
  }
}

export default async function CenikPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  return (
    <main>
      <Nav locale={locale} />
      <div className="pt-24">
        <Pricing />
        <FAQ />
        <LeadMagnet />
        <Footer locale={locale} />
      </div>
    </main>
  )
}
