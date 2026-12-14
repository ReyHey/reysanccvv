export const siteUrl = 'https://reyhey.dev'

export const locales = ['da', 'en'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'da'

// URL path of the home page for each language. Danish is the default at "/".
export const localePath: Record<Locale, string> = {
  da: '/',
  en: '/en',
}

export const ogLocale: Record<Locale, string> = {
  da: 'da_DK',
  en: 'en_US',
}

export const person = {
  name: 'Rey',
  email: 'breyhanullah@gmail.com',
  github: 'https://github.com/ReyHey',
  linkedin: 'https://www.linkedin.com/in/behzadshirzad1/',
}

export const cvPath = '/cv.pdf'
