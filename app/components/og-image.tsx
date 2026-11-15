import { ImageResponse } from 'next/og'
import { getDictionary } from '../../lib/dictionaries'
import { type Locale, person, siteUrl } from '../../lib/site'

export const ogImageSize = { width: 1200, height: 630 }
export const ogImageContentType = 'image/png'

// Shared renderer for the per-language opengraph-image routes.
export function renderOgImage(locale: Locale) {
  const { meta } = getDictionary(locale)

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px 96px',
          backgroundColor: '#000000',
          color: '#ffffff',
        }}
      >
        <div style={{ display: 'flex', fontSize: 144, fontWeight: 700, letterSpacing: -4 }}>
          {person.name}
        </div>
        <div style={{ display: 'flex', marginTop: 8, fontSize: 56, color: '#d4d4d4' }}>
          {meta.jobTitle}
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: 72,
            paddingTop: 32,
            borderTop: '2px solid #404040',
            fontSize: 32,
            color: '#a3a3a3',
          }}
        >
          {new URL(siteUrl).host}
        </div>
      </div>
    ),
    ogImageSize
  )
}
