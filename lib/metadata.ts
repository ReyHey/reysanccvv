import type { Metadata } from 'next'
import { getDictionary } from './dictionaries'
import {
  type Locale,
  defaultLocale,
  localePath,
  locales,
  ogLocale,
  person,
  siteUrl,
} from './site'

export function buildMetadata(locale: Locale): Metadata {
  const { meta } = getDictionary(locale)

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: meta.title,
      template: `%s | ${person.name}`,
    },
    description: meta.description,
    alternates: {
      canonical: localePath[locale],
      languages: {
        da: localePath.da,
        en: localePath.en,
        'x-default': localePath[defaultLocale],
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: localePath[locale],
      siteName: meta.title,
      locale: ogLocale[locale],
      alternateLocale: locales
        .filter((other) => other !== locale)
        .map((other) => ogLocale[other]),
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
    },
    robots: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
    },
  }
}
