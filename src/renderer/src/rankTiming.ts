import { RANKS, type Rank } from '../../shared/ranks'

/** The code builds up first (one segment per rect, two per line), then the badge lands. Sound uses the same clock. */
export const CODE_START_MS = 190
export const SEGMENT_MS = 60

export const lineCount = (rank: Rank): number => Math.min(6, RANKS.indexOf(rank) + 1)
export const stampMs = (rank: Rank): number => CODE_START_MS + lineCount(rank) * 2 * SEGMENT_MS + 90
/** The bar fills after the badge; a level change comes this long after it. */
export const LEVEL_UP_MS = 1080
