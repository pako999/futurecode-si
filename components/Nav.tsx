'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useTranslations, useLocale } from 'next-intl'

const localeLabels: Record<string, string> = { sl: '🇸🇮 SL', hr: '🇭🇷 HR', en: '🇬🇧 EN' }
const localePaths: Record<string, string> = { sl: '/', hr: '/hr', en: '/en' }

export default function Nav({ locale }: { locale: string }) {
  const t = useTranslations('nav')
  const [open, setOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)

  const prefix = locale === 'sl' ? '' : `/${locale}`
  const navLinks = [
    { href: `${prefix}/#work`, label: t('work') },
    { href: `${prefix}/cenik`, label: t('pricing') },
    { href: `${prefix}/#faq`, label: t('faq') },
    { href: `${prefix}/#contact`, label: t('contact') },
  ]

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-void/90 backdrop-blur-md border-b border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link href={prefix || '/'} className="font-heading font-bold text-xl text-white">
          Future<span className="text-violet-bright">code</span>
          <span className="text-violet-bright/60">.si</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Right: lang switcher + CTA */}
        <div className="hidden md:flex items-center gap-3">
          {/* Language switcher */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="text-xs font-heading font-bold text-gray-400 hover:text-white border border-white/10 hover:border-white/20 rounded-full px-3 py-1.5 transition-all"
            >
              {localeLabels[locale]}
            </button>
            {langOpen && (
              <div className="absolute right-0 top-full mt-2 bg-void border border-white/10 rounded-xl overflow-hidden shadow-xl">
                {Object.entries(localeLabels).map(([loc, label]) => (
                  <Link
                    key={loc}
                    href={localePaths[loc]}
                    onClick={() => setLangOpen(false)}
                    className={`block px-4 py-2.5 text-xs font-heading font-bold transition-colors ${
                      loc === locale
                        ? 'bg-violet-bright/20 text-white'
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href={`${prefix}/#contact`}
            className="bg-violet-bright hover:bg-violet text-white font-heading font-bold text-sm px-4 py-2 rounded-xl transition-all hover:shadow-lg hover:shadow-violet-bright/30"
          >
            {t('cta')}
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-gray-400 hover:text-white"
          aria-label="Menu"
        >
          {open ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-void border-t border-white/5 px-4 py-4 flex flex-col gap-3">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-sm text-gray-300 hover:text-white py-2 border-b border-white/5"
            >
              {l.label}
            </Link>
          ))}
          <div className="flex gap-2 pt-2">
            {Object.entries(localeLabels).map(([loc, label]) => (
              <Link
                key={loc}
                href={localePaths[loc]}
                onClick={() => setOpen(false)}
                className={`text-xs font-heading font-bold px-3 py-1.5 rounded-full border transition-all ${
                  loc === locale
                    ? 'bg-violet-bright border-violet-bright text-white'
                    : 'border-white/10 text-gray-400'
                }`}
              >
                {label}
              </Link>
            ))}
          </div>
          <Link
            href={`${prefix}/#contact`}
            onClick={() => setOpen(false)}
            className="mt-2 bg-violet-bright text-white font-heading font-bold text-sm text-center py-3 rounded-xl"
          >
            {t('cta')}
          </Link>
        </div>
      )}
    </header>
  )
}
