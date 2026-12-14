import { getDictionary } from '../../lib/dictionaries'
import { type Locale, person } from '../../lib/site'
import { ContactForm } from './contact-form'
import { Projects } from './projects'
import { Skills } from './skills'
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

      <Skills dict={dict} />
      <Projects dict={dict} />
      <Timeline dict={dict} />
      <ContactForm dict={dict} email={person.email} />
    </div>
  )
}
