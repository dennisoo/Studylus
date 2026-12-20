`find_low(f, start, rate, steps)` should find the weight where the error `f` is lowest. It starts at `start`, measures the slope with the central difference, and takes `steps` steps. It returns the final weight rounded to 2 places.

The code runs, but the weight runs away from the lowest point. Find the mistake and fix it.

For the error `lambda w: (w - 3) ** 2`, start 0, rate 0.1 and 100 steps, the result should be `3.0`.
