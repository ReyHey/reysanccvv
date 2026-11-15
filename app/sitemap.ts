import type { MetadataRoute } from 'next'
import { localePath, locales, siteUrl } from '../lib/site'

const absolute = (path: string) => new URL(path, siteUrl).toString()

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = {
    da: absolute(localePath.da),
    en: absolute(localePath.en),
    'x-default': absolute(localePath.da),
  }

  return locales.map((locale) => ({
    url: absolute(localePath[locale]),
    lastModified: new Date(),
    alternates: { languages },
  }))
}
