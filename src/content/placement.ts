import type { PlacementPack } from '../shared/placement'

const rawPlacementFiles = import.meta.glob('../../content/*/placement.json', {
  eager: true,
  query: '?raw',
  import: 'default'
}) as Record<string, string>

export const PLACEMENT_PACKS: readonly PlacementPack[] = Object.values(rawPlacementFiles).map(
  (raw) => JSON.parse(raw) as PlacementPack
)

export function getPlacementPack(areaId: string): PlacementPack | undefined {
  return PLACEMENT_PACKS.find((pack) => pack.area === areaId)
}
