Write `exactMoves moves steps start goal`. Choose exactly `steps` moves from `moves` and add each one to the current reading. The same move may be used again. Return `some path` for the first path that ends at `goal`, or `none` if there is none.

- **First** means: in each step, try the moves in their given order, and try every way to continue after one move before you try the next move.
- Only the end counts. A path may pass the goal earlier and leave it again.
- With zero steps the result is `some []` if `start` equals `goal`, and `none` otherwise.

`moves` may be empty or contain a value more than once. The tests use only small inputs.
