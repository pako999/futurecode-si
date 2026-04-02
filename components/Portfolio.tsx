import { getTranslations } from 'next-intl/server'

const gradients = [
  'from-violet/60 to-cyan/30',
  'from-emerald/40 to-cyan/40',
  'from-violet-bright/50 to-pink-500/30',
]

const patterns = [
  { bg: '#111128', accent: '#7C3AED' },
  { bg: '#0a1a14', accent: '#10B981' },
  { bg: '#1a0a2e', accent: '#22D3EE' },
]

export default async function Portfolio() {
  const t = await getTranslations('portfolio')

  const projects = [
    { nameKey: 'p1name' as const, typeKey: 'p1type' as const, g: 0 },
    { nameKey: 'p2name' as const, typeKey: 'p2type' as const, g: 1 },
    { nameKey: 'p3name' as const, typeKey: 'p3type' as const, g: 2 },
  ]

  return (
    <section id="work" className="bg-white py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-4xl sm:text-5xl text-gray-900 mb-4">
            {t('title')}
          </h2>
          <p className="text-gray-500 text-lg">{t('sub')}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map(({ nameKey, typeKey, g }) => {
            const p = patterns[g]
            return (
              <div
                key={nameKey}
                className="group rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Mock browser preview */}
                <div
                  className="relative h-52 flex flex-col"
                  style={{ background: p.bg }}
                >
                  {/* Browser bar */}
                  <div className="flex items-center gap-1.5 px-3 py-2 bg-black/20">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                    <div className="flex-1 mx-2 bg-white/10 rounded text-white/30 text-[9px] font-body px-2 py-0.5">
                      futurecode.si
                    </div>
                  </div>
                  {/* Mock content */}
                  <div className="flex-1 flex flex-col items-center justify-center p-4 gap-2">
                    <div
                      className="h-1.5 rounded-full w-3/4 opacity-60"
                      style={{ background: p.accent }}
                    />
                    <div className="h-1 rounded-full w-1/2 bg-white/20" />
                    <div className="h-1 rounded-full w-2/3 bg-white/10" />
                    <div
                      className="mt-3 px-4 py-1.5 rounded-lg text-white text-[10px] font-heading font-bold"
                      style={{ background: p.accent + '99' }}
                    >
                      {t('viewSite')}
                    </div>
                  </div>
                  {/* Lighthouse badge */}
                  <div className="absolute top-10 right-3 bg-emerald text-white font-heading font-bold text-[10px] px-2 py-0.5 rounded-full">
                    95+
                  </div>
                </div>

                <div className="p-5 bg-white">
                  <p className="text-xs text-gray-400 font-heading font-bold uppercase tracking-wider mb-1">
                    {t(typeKey)}
                  </p>
                  <h3 className="font-heading font-bold text-gray-900 text-lg">{t(nameKey)}</h3>
                  <div className="mt-3 flex gap-2">
                    <span className="text-xs bg-violet-bright/10 text-violet-bright font-heading font-bold px-2 py-0.5 rounded-full">Next.js</span>
                    <span className="text-xs bg-emerald/10 text-emerald font-heading font-bold px-2 py-0.5 rounded-full">Vercel</span>
                    <span className="text-xs bg-cyan/10 text-cyan font-heading font-bold px-2 py-0.5 rounded-full">SEO</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
