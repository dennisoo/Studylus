Write `train(points, labels, max_rounds)` without any library. `points` is a list of `(x1, x2)` pairs with whole numbers, `labels` holds -1 or 1 for each point, and `max_rounds` is a whole number, 0 or more.

Start with `w1 = 0`, `w2 = 0` and `b = 0`. One **round** goes through the points in the given order. For each point:

- `score = w1 * x1 + w2 * x2 + b`, with the current weights
- if `label * score <= 0` (the point is on the wrong side, or exactly on the line), set `w1 += label * x1`, `w2 += label * x2` and `b += label`. The next point already uses the new weights.

Stop after `max_rounds` rounds, or earlier after a round in which no point needed a correction. Return the tuple `(w1, w2, b)`. With `max_rounds = 0` that is `(0, 0, 0)`.
