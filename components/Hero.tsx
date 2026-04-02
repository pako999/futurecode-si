import { getTranslations } from 'next-intl/server'
import Link from 'next/link'

export default async function Hero() {
  const t = await getTranslations('hero')

  return (
    <section className="relative bg-void min-h-screen flex items-center overflow-hidden">
      {/* Background glow blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-violet/30 rounded-full blur-[120px] opacity-60" />
        <div className="absolute top-1/3 right-0 w-[300px] h-[300px] bg-cyan/10 rounded-full blur-[80px]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-32 pb-24 text-center">

        {/* Badges row */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          <span className="inline-flex items-center gap-2 bg-red-600 text-white font-heading font-bold text-xs uppercase tracking-widest px-4 py-1.5 rounded-full animate-pulse">
            <span className="w-1.5 h-1.5 bg-white rounded-full animate-blink" />
            {t('saleBadge')}
          </span>
          <span className="inline-flex items-center gap-2 bg-white/5 border border-white/10 text-gray-300 font-heading font-bold text-xs px-4 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 bg-emerald rounded-full animate-blink" />
            {t('badge')}
          </span>
        </div>

        {/* Headline */}
        <h1 className="font-heading font-bold text-white leading-[1.1] mb-6">
          <span className="block text-4xl sm:text-5xl lg:text-7xl">{t('h1a')}</span>
          <span className="block text-4xl sm:text-5xl lg:text-7xl gradient-text">{t('h1b')}</span>
        </h1>

        {/* Sub */}
        <p className="max-w-2xl mx-auto text-gray-400 text-lg sm:text-xl leading-relaxed mb-10">
          {t('sub')}
        </p>

        {/* Mini stats */}
        <div className="inline-flex items-center gap-6 bg-white/5 border border-white/10 rounded-2xl px-6 py-3 mb-10 text-sm">
          {['stat1', 'stat2', 'stat3'].map((s, i) => (
            <div key={s} className={`flex items-center gap-4 ${i > 0 ? 'border-l border-white/10 pl-6' : ''}`}>
              <div>
                <div className="font-heading font-bold text-white text-lg leading-tight">{t(`${s}Val` as 'stat1Val')}</div>
                <div className="text-gray-500 text-xs">{t(s as 'stat1')}</div>
              </div>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            className="w-full sm:w-auto bg-violet-bright hover:bg-violet text-white font-heading font-bold text-base px-8 py-4 rounded-2xl transition-all hover:-translate-y-0.5 shadow-lg shadow-violet-bright/30 hover:shadow-violet-bright/50"
          >
            {t('cta')}
          </a>
          <a
            href="#work"
            className="w-full sm:w-auto bg-white/5 hover:bg-white/10 border border-white/10 text-white font-heading font-bold text-base px-8 py-4 rounded-2xl transition-all"
          >
            {t('ctaSecondary')}
          </a>
        </div>
        <p className="mt-4 text-gray-500 text-sm">{t('ctaNote')}</p>
      </div>
    </section>
  )
}
