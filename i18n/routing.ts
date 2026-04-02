import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['sl', 'hr', 'en'],
  defaultLocale: 'sl',
  localePrefix: 'as-needed', // /  = SL,  /hr/ = HR,  /en/ = EN
})
