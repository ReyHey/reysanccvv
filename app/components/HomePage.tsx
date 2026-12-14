import { getDictionary } from '../../lib/dictionaries'
import type { Locale } from '../../lib/site'
import { Projects } from './projects'
import { Timeline } from './timeline'

export function HomePage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale)

  return (
    <div>
      <section className="mb-8">
        <h1 className="mb-8 text-2xl font-semibold tracking-tighter">
          {dict.home.aboutHeading}
        </h1>
        <p className="mb-4">{dict.home.bio}</p>
      </section>

      <Projects dict={dict} />
      <Timeline dict={dict} />
    </div>
  )
}
