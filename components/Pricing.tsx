import { getTranslations } from 'next-intl/server'

type Plan = {
  name: string
  normal?: string
  price: string
  save?: string
  description: string
  cta: string
  features: string[]
  featured?: boolean
  badge?: string
  meta?: string
}

function CheckIcon({ className = 'text-emerald' }: { className?: string }) {
  return (
    <svg className={`h-5 w-5 flex-shrink-0 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
    </svg>
  )
}

export default async function Pricing() {
  const t = await getTranslations('pricing')

  const starterFeatures = Array.from({ length: 9 }, (_, i) => t(`starterF${i + 1}` as 'starterF1'))
  const proFeatures = Array.from({ length: 9 }, (_, i) => t(`proF${i + 1}` as 'proF1'))
  const saasFeatures = Array.from({ length: 8 }, (_, i) => t(`saasF${i + 1}` as 'saasF1'))

  const plans: Plan[] = [
    {
      name: t('starterName'),
      normal: t('starterNormal'),
      price: t('starterSale'),
      save: t('starterSave'),
      description: t('starterDesc'),
      cta: t('starterCta'),
      features: starterFeatures,
    },
    {
      name: t('proName'),
      normal: t('proNormal'),
      price: t('proSale'),
      save: t('proSave'),
      description: t('proDesc'),
      cta: t('proCta'),
      features: proFeatures,
      featured: true,
      badge: t('popular'),
    },
    {
      name: t('saasName'),
      price: t('saasPrice'),
      description: t('saasDesc'),
      cta: t('saasCta'),
      features: saasFeatures,
      badge: t('saasBadge'),
      meta: t('saasMeta'),
    },
  ]

  return (
    <section id="pricing" className="relative overflow-hidden bg-slate-50 py-24 sm:py-28">
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 font-heading text-sm font-bold uppercase tracking-[0.28em] text-violet-bright">
            {t('eyebrow')}
          </p>
          <h2 className="font-heading text-4xl font-bold tracking-[-0.04em] text-gray-950 sm:text-6xl">
            {t('title')}
          </h2>
          <p className="mt-5 text-lg leading-8 text-gray-600">{t('sub')}</p>
          <p className="mt-5 inline-flex rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-bold text-gray-500 shadow-sm">
            {t('payment')}
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`relative flex flex-col overflow-hidden rounded-[2rem] border p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-2xl ${
                plan.featured
                  ? 'border-violet-bright/30 bg-void text-white shadow-violet-bright/20'
                  : 'border-gray-200 bg-white text-gray-950'
              }`}
            >
              {plan.featured && (
                <div className="absolute inset-0 -z-0 bg-[radial-gradient(circle_at_top_right,rgba(124,58,237,.36),transparent_35%)]" />
              )}
              <div className="relative z-10 flex flex-1 flex-col">
                <div className="flex min-h-10 items-center justify-between gap-4">
                  <p className={`font-heading text-sm font-bold uppercase tracking-[0.22em] ${plan.featured ? 'text-gray-400' : 'text-gray-400'}`}>
                    {plan.name}
                  </p>
                  {plan.badge && (
                    <span
                      className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold ${
                        plan.featured ? 'bg-violet-bright text-white' : 'bg-violet-bright/10 text-violet-bright'
                      }`}
                    >
                      {plan.badge}
                    </span>
                  )}
                </div>

                <div className="mt-7">
                  <div className="flex flex-wrap items-end gap-3">
                    <span className="font-heading text-5xl font-bold tracking-[-0.05em]">{plan.price}</span>
                    {plan.normal && (
                      <span className={`pb-2 font-heading text-xl font-bold line-through ${plan.featured ? 'text-gray-600' : 'text-gray-300'}`}>
                        {plan.normal}
                      </span>
                    )}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {plan.save && (
                      <span className="inline-flex rounded-full bg-emerald/10 px-3 py-1 text-xs font-bold text-emerald">
                        {plan.save}
                      </span>
                    )}
                    {plan.meta && (
                      <span className="inline-flex rounded-full bg-cyan/10 px-3 py-1 text-xs font-bold text-cyan">
                        {plan.meta}
                      </span>
                    )}
                  </div>
                  <p className={`mt-5 min-h-[4.5rem] text-sm leading-6 ${plan.featured ? 'text-gray-400' : 'text-gray-600'}`}>
                    {plan.description}
                  </p>
                </div>

                <ul className="mt-7 flex-1 space-y-3 border-t border-current/10 pt-7">
                  {plan.features.map((feature) => (
                    <li key={feature} className={`flex gap-3 text-sm leading-6 ${plan.featured ? 'text-gray-300' : 'text-gray-600'}`}>
                      <CheckIcon className={plan.featured ? 'text-violet-bright' : 'text-emerald'} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`mt-8 block rounded-2xl px-5 py-4 text-center font-heading font-bold transition-all ${
                    plan.featured
                      ? 'bg-violet-bright text-white hover:bg-violet hover:shadow-lg hover:shadow-violet-bright/30'
                      : 'bg-gray-950 text-white hover:bg-gray-800'
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 overflow-hidden rounded-[2rem] border border-violet-bright/20 bg-void p-6 text-white shadow-2xl shadow-violet-bright/10 md:p-8">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="font-heading text-sm font-bold uppercase tracking-[0.28em] text-cyan">{t('saasSectionEyebrow')}</p>
              <h3 className="mt-3 font-heading text-3xl font-bold tracking-[-0.03em] sm:text-4xl">{t('saasSectionTitle')}</h3>
              <p className="mt-4 max-w-3xl text-gray-400">{t('saasSectionText')}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-center sm:min-w-[360px]">
              <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                <p className="font-heading text-3xl font-bold">{t('saasPrice')}</p>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-gray-500">{t('saasPriceLabel')}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                <p className="font-heading text-3xl font-bold">{t('saasDeployValue')}</p>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-gray-500">{t('saasDeployLabel')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
