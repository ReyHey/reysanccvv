import { getDictionary } from '../../lib/dictionaries'
import type { Locale } from '../../lib/site'

export function NotFoundContent({ locale }: { locale: Locale }) {
  const { notFound } = getDictionary(locale)

  return (
    <section>
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">
        {notFound.heading}
      </h1>
      <p className="mb-4">{notFound.body}</p>
    </section>
  )
}
