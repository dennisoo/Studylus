import { en } from './en'
import { DEFAULT_LOCALE, type Locale, type Messages, SUPPORTED_LOCALES } from './types'

export { DEFAULT_LOCALE, SUPPORTED_LOCALES, type EmptyOutputMessage, type Locale, type Messages } from './types'

const CATALOG: Record<Locale, Messages> = { en }

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (SUPPORTED_LOCALES as readonly string[]).includes(value)
}

export function getMessages(locale: Locale = DEFAULT_LOCALE): Messages {
  return CATALOG[locale] ?? CATALOG[DEFAULT_LOCALE]
}
