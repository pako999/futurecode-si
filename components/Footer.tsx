import { getTranslations } from 'next-intl/server'
import Link from 'next/link'

export default async function Footer({ locale }: { locale: string }) {
  const t = await getTranslations('footer')
  const prefix = locale === 'sl' ? '' : `/${locale}`

  const links = [
    { href: `${prefix}/`, label: t('linkHome') },
    { href: `${prefix}/#work`, label: t('linkWork') },
    { href: `${prefix}/cenik`, label: t('linkPricing') },
    { href: `${prefix}/#faq`, label: t('linkFaq') },
    { href: `${prefix}/#contact`, label: t('linkContact') },
  ]

  const trustBadges = [t('trust1'), t('trust2'), t('trust3'), t('trust4')]

  return (
    <footer className="bg-void border-t border-white/5">
      {/* Trust bar */}
      <div className="border-b border-white/5 py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-center gap-4">
          {trustBadges.map((badge) => (
            <span
              key={badge}
              className="flex items-center gap-2 text-gray-500 text-xs font-heading font-bold"
            >
              <span className="w-1 h-1 rounded-full bg-violet-bright" />
              {badge}
            </span>
          ))}
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 grid sm:grid-cols-3 gap-10">
        {/* Brand */}
        <div>
          <div className="font-heading font-bold text-2xl text-white mb-3">
            Future<span className="text-violet-bright">code</span>
            <span className="text-violet-bright/60">.si</span>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed max-w-[200px]">
            {t('tagline')}
          </p>
          <div className="flex gap-3 mt-5">
            {/* Placeholder social icons */}
            {['instagram', 'linkedin', 'facebook'].map((s) => (
              <a
                key={s}
                href="#"
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 flex items-center justify-center text-gray-500 hover:text-white transition-colors"
                aria-label={s}
              >
                <span className="text-xs font-heading font-bold uppercase">{s[0]}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        <div>
          <p className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-5">
            {t('colLinks')}
          </p>
          <ul className="space-y-3">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-gray-500 hover:text-white text-sm transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-5">
            {t('colContact')}
          </p>
          <ul className="space-y-3">
            <li>
              <a
                href={`mailto:${t('email')}`}
                className="text-gray-500 hover:text-white text-sm transition-colors"
              >
                {t('email')}
              </a>
            </li>
            <li>
              <a
                href={`tel:${t('phone').replace(/\s/g, '')}`}
                className="text-gray-500 hover:text-white text-sm transition-colors"
              >
                {t('phone')}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 py-5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-gray-600 text-xs">{t('legal')}</p>
          <div className="flex gap-4">
            <a href="#" className="text-gray-600 hover:text-gray-400 text-xs transition-colors">
              {t('privacy')}
            </a>
            <a href="#" className="text-gray-600 hover:text-gray-400 text-xs transition-colors">
              {t('cookies')}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
