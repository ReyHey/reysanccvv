import type { Dictionary } from '../../lib/dictionaries'

// Skill lists live in lib/dictionaries (da.ts / en.ts).
export function Skills({ dict }: { dict: Dictionary }) {
  return (
    <section className="mb-8">
      <h2 className="font-semibold text-2xl mb-6 tracking-tighter">
        {dict.skills.heading}
      </h2>
      <dl className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-[max-content_1fr]">
        {dict.skills.groups.map((group) => (
          <div key={group.label} className="contents">
            <dt className="text-sm text-neutral-400 sm:pt-1">{group.label}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="px-2.5 py-1 text-sm rounded-full border border-neutral-800 bg-neutral-900 text-neutral-200"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
