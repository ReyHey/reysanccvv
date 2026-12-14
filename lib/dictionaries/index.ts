import type { Locale } from '../site'
import { da } from './da'
import { en } from './en'
import type { Dictionary } from './types'

const dictionaries: Record<Locale, Dictionary> = { da, en }

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale]
}

export type { Dictionary } from './types'
