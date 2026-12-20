Write `descend(slope, start, rate, steps)`. `slope` is a function that returns the slope of the error at a weight, `start` is the first weight, `rate` the learning rate, and `steps` the number of steps (0 or more).

Repeat `steps` times: `w = w - rate * slope(w)`. In maths that is $w \leftarrow w - \eta \cdot f'(w)$ with $\eta$ = `rate`. Return the list of all visited weights, starting with `start`, so it has `steps + 1` values. Round each value to 3 places in the list, but keep calculating with the unrounded `w`.

For `slope = lambda w: 2 * (w - 3)`, `start = 0`, `rate = 0.25` and 3 steps, the list is `[0, 1.5, 2.25, 2.625]`.
