'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'

export default function LeadMagnet() {
  const t = useTranslations('lead')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name || !email) return
    setLoading(true)
    // Replace with your actual form endpoint (e.g. Resend, Formspree, etc.)
    await new Promise((r) => setTimeout(r, 800))
    setSent(true)
    setLoading(false)
  }

  return (
    <section id="contact" className="bg-void py-24 relative overflow-hidden">
      {/* Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-violet/30 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="font-heading font-bold text-3xl sm:text-5xl text-white mb-4 leading-tight">
          {t('title')}
        </h2>
        <p className="text-gray-400 text-lg mb-10 leading-relaxed">{t('sub')}</p>

        {sent ? (
          <div className="bg-emerald/10 border border-emerald/30 rounded-3xl px-8 py-10">
            <div className="text-5xl mb-4">✅</div>
            <h3 className="font-heading font-bold text-white text-2xl mb-2">{t('successTitle')}</h3>
            <p className="text-gray-400">{t('successSub')}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t('placeholder')}
              required
              className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-500 font-body rounded-2xl px-5 py-4 focus:outline-none focus:border-violet-bright/60 transition-colors"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('emailPlaceholder')}
              required
              className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-500 font-body rounded-2xl px-5 py-4 focus:outline-none focus:border-violet-bright/60 transition-colors"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-violet-bright hover:bg-violet disabled:opacity-60 text-white font-heading font-bold text-base py-4 rounded-2xl transition-all hover:-translate-y-0.5 shadow-lg shadow-violet-bright/30"
            >
              {loading ? '...' : t('cta')}
            </button>
          </form>
        )}

        <p className="mt-6 text-gray-500 text-sm">{t('note')}</p>
      </div>
    </section>
  )
}
