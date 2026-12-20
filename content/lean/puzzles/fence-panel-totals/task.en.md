`fenceFit span panels gap` gets a fence length, a panel count, and the normal gap width. Return `some (width, wide)` for a fit, or `none`.

- Panels have the same positive whole width. There are gaps only between neighbors.
- Each gap has width `gap` or `gap + 1`. No two wider gaps may touch the same panel. `wide` counts wider gaps.
- The fence must fill the length exactly. Zero panels never fit. There are at most 200 panels.
