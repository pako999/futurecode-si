import { getTranslations } from 'next-intl/server'

export default async function SocialProof() {
  const t = await getTranslations('proof')

  const stats = [
    { num: t('s1num'), label: t('s1label') },
    { num: t('s2num'), label: t('s2label') },
    { num: t('s3num'), label: t('s3label') },
    { num: t('s4num'), label: t('s4label') },
  ]

  return (
    <section className="bg-void border-y border-white/5 py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <p className="text-center text-gray-500 text-sm font-heading font-bold uppercase tracking-widest mb-10">
          {t('title')}
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x md:divide-white/10">
          {stats.map(({ num, label }) => (
            <div key={label} className="text-center px-4">
              <div className="font-heading font-bold text-4xl text-white mb-1 gradient-text">
                {num}
              </div>
              <div className="text-gray-500 text-sm">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
