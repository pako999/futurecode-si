import { getTranslations } from 'next-intl/server'

export default async function Hero() {
  const t = await getTranslations('hero')

  const stats = ['stat1', 'stat2', 'stat3'] as const

  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-void pt-24 text-white">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[620px] w-[920px] -translate-x-1/2 rounded-full bg-violet-bright/20 blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-[420px] w-[520px] rounded-full bg-cyan/10 blur-[110px]" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-24 pt-12 sm:px-6 lg:min-h-[calc(100vh-6rem)] lg:grid-cols-[1.02fr_.98fr] lg:pt-0">
        <div className="text-center lg:text-left">
          <div className="mb-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-white/80 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-emerald shadow-[0_0_16px_rgba(16,185,129,.9)]" />
              {t('badge')}
            </span>
            <span className="inline-flex items-center rounded-full border border-violet-bright/30 bg-violet-bright/15 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-violet-100">
              {t('saleBadge')}
            </span>
          </div>

          <h1 className="font-heading text-5xl font-bold leading-[0.98] tracking-[-0.05em] text-white sm:text-6xl lg:text-7xl xl:text-8xl">
            {t('h1a')}
            <span className="mt-2 block gradient-text">{t('h1b')}</span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-gray-300 sm:text-xl lg:mx-0">
            {t('sub')}
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
            <a
              href="#contact"
              className="group inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-white px-8 py-4 font-heading font-bold text-void shadow-2xl shadow-white/10 transition-all hover:-translate-y-0.5 hover:bg-gray-100 sm:w-auto"
            >
              {t('cta')}
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#pricing"
              className="inline-flex w-full items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-8 py-4 font-heading font-bold text-white backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white/10 sm:w-auto"
            >
              {t('ctaSecondary')}
            </a>
          </div>
          <p className="mt-4 text-sm text-gray-500">{t('ctaNote')}</p>

          <div className="mt-12 grid gap-3 rounded-3xl border border-white/10 bg-white/[0.04] p-3 backdrop-blur sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s} className="rounded-2xl bg-white/[0.04] px-5 py-4 text-left">
                <div className="font-heading text-2xl font-bold text-white">{t(`${s}Val`)}</div>
                <div className="mt-1 text-xs font-bold uppercase tracking-[0.2em] text-gray-500">{t(s)}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-2xl lg:mx-0">
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-violet-bright/30 via-cyan/10 to-transparent blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#101027]/90 p-4 shadow-2xl shadow-black/40 backdrop-blur">
            <div className="mb-4 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">{t('previewLabel')}</p>
                <p className="mt-1 font-heading text-lg font-bold text-white">{t('previewTitle')}</p>
              </div>
              <span className="rounded-full bg-emerald/15 px-3 py-1 text-xs font-bold text-emerald">{t('previewStatus')}</span>
            </div>

            <div className="grid gap-4 md:grid-cols-[1fr_.76fr]">
              <div className="rounded-3xl bg-gradient-to-br from-white to-gray-100 p-5 text-gray-900">
                <div className="mb-8 h-10 w-10 rounded-2xl bg-void" />
                <p className="font-heading text-3xl font-bold leading-tight tracking-[-0.03em]">{t('mockupTitle')}</p>
                <p className="mt-3 text-sm leading-6 text-gray-500">{t('mockupText')}</p>
                <div className="mt-8 h-3 w-32 rounded-full bg-violet-bright" />
              </div>

              <div className="space-y-4">
                <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-5">
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{t('metricLabel')}</span>
                    <span>{t('metricValue')}</span>
                  </div>
                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-[95%] rounded-full bg-gradient-to-r from-violet-bright to-cyan" />
                  </div>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">{t('stackLabel')}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {['Next.js', 'Vercel', 'SEO', 'GDPR'].map((item) => (
                      <span key={item} className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-white/80">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
