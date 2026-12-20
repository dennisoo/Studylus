`spill(seed, cap, days)` gets a starting level, a capacity and a number of days. Return (final level, total spill).

- Each day, double the level and add one.
- If the new level is above capacity, add only the excess to the spill. Immediately reset the level to the original seed. Reaching capacity exactly causes no spill.
- Before day one the level equals the seed and the spill is zero.
- Inputs are integers. The seed lies between zero and capacity. Capacity is at most one billion; days range from zero to one trillion.
