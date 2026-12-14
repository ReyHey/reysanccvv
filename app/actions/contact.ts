'use server'

import { person } from '../../lib/site'

export type ContactResult = { ok: true } | { ok: false; error: 'invalid' | 'failed' }

const MAX = { name: 100, email: 200, message: 5000 }
// Forms submitted faster than this after the page loaded are almost certainly bots.
const MIN_FILL_MS = 3000

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function field(form: FormData, key: string): string {
  const value = form.get(key)
  return typeof value === 'string' ? value.trim() : ''
}

/**
 * Sends the contact form to the site owner through Resend's HTTP API.
 * Needs RESEND_API_KEY. CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL are optional:
 * without a verified domain Resend only sends from onboarding@resend.dev, and
 * only to the email address of the Resend account.
 */
export async function sendContactMessage(form: FormData): Promise<ContactResult> {
  const name = field(form, 'name')
  const email = field(form, 'email')
  const message = field(form, 'message')

  // Honeypot: hidden from people, filled in by bots. Pretend it worked.
  if (field(form, 'website')) return { ok: true }
  const startedAt = Number(field(form, 'startedAt'))
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS) {
    return { ok: true }
  }

  if (
    !name ||
    !message ||
    !EMAIL_RE.test(email) ||
    name.length > MAX.name ||
    email.length > MAX.email ||
    message.length > MAX.message
  ) {
    return { ok: false, error: 'invalid' }
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('Contact form: RESEND_API_KEY is not set')
    return { ok: false, error: 'failed' }
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>',
        to: [process.env.CONTACT_TO_EMAIL || person.email],
        reply_to: email,
        subject: `Ny besked fra ${name} via portfolio`,
        text: `Navn: ${name}\nMail: ${email}\n\n${message}`,
      }),
      cache: 'no-store',
    })
    if (!res.ok) {
      console.error('Contact form: Resend responded', res.status, await res.text())
      return { ok: false, error: 'failed' }
    }
    return { ok: true }
  } catch (err) {
    console.error('Contact form: request to Resend failed', err)
    return { ok: false, error: 'failed' }
  }
}
