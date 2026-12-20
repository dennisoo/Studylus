Give `driftProof start target bands` a starting reading, a target and up to 40 inclusive ranges. Return the earliest step count at which every surviving path has visited the target.

- Each step adds either −1 or 1. Never take three successive steps in the same direction. Discard paths whose new reading is outside that step's range.
- A visit counts forever on that path, even after leaving the target. Step zero is at the starting reading and has no range.
- At least one path must survive at the reported step. If no step qualifies, return `none`. Every range has lower bound at most upper bound.
