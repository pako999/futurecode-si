import { getTranslations } from 'next-intl/server'

export default async function Pricing() {
  const t = await getTranslations('pricing')

  const starterFeatures = Array.from({ length: 9 }, (_, i) => t(`starterF${i + 1}` as 'starterF1'))
  const proFeatures = Array.from({ length: 9 }, (_, i) => t(`proF${i + 1}` as 'proF1'))

  return (
    <section id="pricing" className="bg-gray-50 py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-6">
          <h2 className="font-heading font-bold text-4xl sm:text-5xl text-gray-900 mb-4">
            {t('title')}
          </h2>
          <p className="text-gray-500 text-lg">{t('sub')}</p>
        </div>

        <p className="text-center text-sm text-gray-400 mb-12 font-heading font-bold">
          {t('payment')}
        </p>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Starter */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 flex flex-col">
            <div className="mb-6">
              <p className="font-heading font-bold text-gray-400 text-sm uppercase tracking-wider mb-2">
                {t('starterName')}
              </p>
              <div className="flex items-end gap-3 mb-1">
                <span className="font-heading font-bold text-5xl text-gray-900">{t('starterSale')}</span>
                <span className="font-heading font-bold text-xl text-gray-300 line-through pb-1">{t('starterNormal')}</span>
              </div>
              <span className="inline-block bg-emerald/10 text-emerald font-heading font-bold text-xs px-3 py-1 rounded-full">
                {t('starterSave')}
              </span>
              <p className="text-gray-500 text-sm mt-3 leading-relaxed">{t('starterDesc')}</p>
            </div>

            <ul className="space-y-3 flex-1 mb-8">
              {starterFeatures.map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm text-gray-600">
                  <svg className="w-4 h-4 text-emerald flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  {f}
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className="block text-center bg-gray-900 hover:bg-gray-700 text-white font-heading font-bold py-4 rounded-2xl transition-all"
            >
              {t('starterCta')}
            </a>
          </div>

          {/* Pro — highlighted */}
          <div className="relative bg-void rounded-3xl border border-violet-bright/30 shadow-2xl glow-violet p-8 flex flex-col">
            {/* Popular badge */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
              <span className="bg-violet-bright text-white font-heading font-bold text-xs px-4 py-1.5 rounded-full whitespace-nowrap">
                {t('popular')}
              </span>
            </div>

            <div className="mb-6">
              <p className="font-heading font-bold text-gray-400 text-sm uppercase tracking-wider mb-2">
                {t('proName')}
              </p>
              <div className="flex items-end gap-3 mb-1">
                <span className="font-heading font-bold text-5xl text-white">{t('proSale')}</span>
                <span className="font-heading font-bold text-xl text-gray-500 line-through pb-1">{t('proNormal')}</span>
              </div>
              <span className="inline-block bg-emerald/10 text-emerald font-heading font-bold text-xs px-3 py-1 rounded-full">
                {t('proSave')}
              </span>
              <p className="text-gray-400 text-sm mt-3 leading-relaxed">{t('proDesc')}</p>
            </div>

            <ul className="space-y-3 flex-1 mb-8">
              {proFeatures.map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm text-gray-300">
                  <svg className="w-4 h-4 text-violet-bright flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  {f}
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className="block text-center bg-violet-bright hover:bg-violet text-white font-heading font-bold py-4 rounded-2xl transition-all hover:shadow-lg hover:shadow-violet-bright/30"
            >
              {t('proCta')}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
