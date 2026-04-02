'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'

export default function FAQ() {
  const t = useTranslations('faq')
  const [open, setOpen] = useState<number | null>(null)

  const items = Array.from({ length: 6 }, (_, i) => ({
    q: t(`q${i + 1}` as 'q1'),
    a: t(`a${i + 1}` as 'a1'),
  }))

  return (
    <section id="faq" className="bg-white py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <h2 className="font-heading font-bold text-4xl sm:text-5xl text-gray-900 mb-4">
            {t('title')}
          </h2>
          <p className="text-gray-500 text-lg">{t('sub')}</p>
        </div>

        <div className="space-y-3">
          {items.map(({ q, a }, i) => (
            <div
              key={i}
              className={`border rounded-2xl overflow-hidden transition-all ${
                open === i ? 'border-violet-bright/30 shadow-sm' : 'border-gray-100'
              }`}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="font-heading font-bold text-gray-900 text-base leading-snug">{q}</span>
                <span
                  className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                    open === i ? 'bg-violet-bright text-white rotate-180' : 'bg-gray-100 text-gray-400'
                  }`}
                >
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </button>
              {open === i && (
                <div className="px-6 pb-6">
                  <p className="text-gray-500 leading-relaxed">{a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
