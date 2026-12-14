'use client'

import { useEffect, useRef, useState } from 'react'
import { sendContactMessage } from '../actions/contact'
import type { Dictionary } from '../../lib/dictionaries'

type Status = 'idle' | 'sending' | 'sent' | 'invalid' | 'failed'

const inputClass =
  'w-full rounded-md border border-neutral-800 bg-neutral-900 px-3 py-2 text-sm text-neutral-100 placeholder-neutral-500 outline-none transition-colors focus:border-neutral-500'

export function ContactForm({ dict, email }: { dict: Dictionary; email: string }) {
  const t = dict.contact
  const [status, setStatus] = useState<Status>('idle')
  const startedAt = useRef<HTMLInputElement>(null)

  // The page is static, so the start time has to be set in the browser.
  useEffect(() => {
    if (startedAt.current) startedAt.current.value = String(Date.now())
  }, [])

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('sending')
    try {
      const result = await sendContactMessage(new FormData(form))
      if (result.ok) {
        form.reset()
        setStatus('sent')
      } else {
        setStatus(result.error)
      }
    } catch {
      setStatus('failed')
    }
  }

  return (
    <section id="contact" className="mb-8 scroll-mt-24">
      <h2 className="font-semibold text-2xl mb-2 tracking-tighter">{t.heading}</h2>
      <p className="text-neutral-400 text-sm mb-6">{t.intro}</p>

      {status === 'sent' ? (
        <p role="status" className="rounded-md border border-neutral-800 bg-neutral-900 p-4 text-sm">
          {t.sent}
        </p>
      ) : (
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block space-y-1">
              <span className="text-sm text-neutral-300">{t.name}</span>
              <input name="name" required maxLength={100} autoComplete="name" className={inputClass} />
            </label>
            <label className="block space-y-1">
              <span className="text-sm text-neutral-300">{t.email}</span>
              <input name="email" type="email" required maxLength={200} autoComplete="email" className={inputClass} />
            </label>
          </div>
          <label className="block space-y-1">
            <span className="text-sm text-neutral-300">{t.message}</span>
            <textarea name="message" required maxLength={5000} rows={5} className={inputClass} />
          </label>

          {/* Spam traps: a field only bots fill in, and the time the form was opened. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label>
              Website
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <input ref={startedAt} type="hidden" name="startedAt" defaultValue="" />

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="rounded-md bg-neutral-100 px-4 py-2 text-sm font-medium text-neutral-900 transition-colors hover:bg-white disabled:opacity-60"
            >
              {status === 'sending' ? t.sending : t.send}
            </button>
            {(status === 'invalid' || status === 'failed') && (
              <p role="alert" className="text-sm text-red-400">
                {status === 'invalid' ? t.invalid : t.failed}{' '}
                {status === 'failed' && (
                  <a href={`mailto:${email}`} className="underline underline-offset-4">
                    {email}
                  </a>
                )}
              </p>
            )}
          </div>
        </form>
      )}
    </section>
  )
}
