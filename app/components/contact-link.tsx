'use client'

import { useEffect, useState } from 'react'

// A mailto: link only works when the visitor has a mail app set up, which
// webmail users (e.g. Gmail in the browser) often don't. So the click also
// copies the address and says so; the mail app still opens if there is one.
export function ContactLink({
  email,
  label,
  copiedLabel,
  className,
}: {
  email: string
  label: string
  copiedLabel: string
  className?: string
}) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2500)
    return () => clearTimeout(timer)
  }, [copied])

  return (
    <a
      href={`mailto:${email}`}
      title={email}
      className={className}
      onClick={() => {
        navigator.clipboard?.writeText(email).then(
          () => setCopied(true),
          () => {},
        )
      }}
    >
      <span aria-live="polite">{copied ? copiedLabel : label}</span>
    </a>
  )
}
