const STORAGE_KEY = 'studylus.card-area'

/** The area whose flashcards were opened or chosen last. */
export const lastCardArea = () => window.localStorage.getItem(STORAGE_KEY) ?? undefined
export const rememberCardArea = (areaId: string) => window.localStorage.setItem(STORAGE_KEY, areaId)
