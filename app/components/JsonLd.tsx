import { getDictionary } from '../../lib/dictionaries'
import { type Locale, localePath, person, siteUrl } from '../../lib/site'

export function JsonLd({ locale }: { locale: Locale }) {
  const { meta, skills } = getDictionary(locale)
  const pageUrl = new URL(localePath[locale], siteUrl).toString()

  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${siteUrl}/#person`,
        name: person.name,
        jobTitle: meta.jobTitle,
        url: siteUrl,
        email: person.email,
        knowsAbout: skills.groups.slice(0, 3).flatMap((group) => group.items),
        sameAs: [person.github, person.linkedin],
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        name: meta.title,
        description: meta.description,
        url: pageUrl,
        inLanguage: locale,
        author: { '@id': `${siteUrl}/#person` },
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      // Escape "<" so the JSON can never close the script tag.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  )
}
