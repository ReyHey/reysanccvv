import { notFound } from 'next/navigation'

// Catch-all so unknown URLs render this language's not-found page
// (needed because each language has its own root layout).
export default function CatchAll() {
  notFound()
}
