import { getTranslations } from 'next-intl/server'

export default async function HowItWorks() {
  const t = await getTranslations('how')

  const steps = [
    { num: t('s1num'), title: t('s1title'), desc: t('s1desc'), icon: '📋' },
    { num: t('s2num'), title: t('s2title'), desc: t('s2desc'), icon: '⚡' },
    { num: t('s3num'), title: t('s3title'), desc: t('s3desc'), icon: '🚀' },
  ]

  return (
    <section className="bg-gray-50 py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-4xl sm:text-5xl text-gray-900 mb-4">
            {t('title')}
          </h2>
          <p className="text-gray-500 text-lg">{t('sub')}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 relative">
          {/* Connector line on desktop */}
          <div className="hidden md:block absolute top-10 left-[calc(16.67%+2rem)] right-[calc(16.67%+2rem)] h-px bg-gradient-to-r from-transparent via-violet-bright/40 to-transparent" />

          {steps.map(({ num, title, desc, icon }, i) => (
            <div
              key={num}
              className="relative bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="font-heading font-bold text-violet-bright/20 text-5xl leading-none select-none">
                  {num}
                </span>
                <span className="text-3xl">{icon}</span>
              </div>
              <h3 className="font-heading font-bold text-xl text-gray-900 mb-3">{title}</h3>
              <p className="text-gray-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
