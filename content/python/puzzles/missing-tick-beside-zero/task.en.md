`tick(x, step, low, high)` gets a starting position, a tick spacing and two paint limits. Return the first unpainted tick strictly above the start.

- Ticks are all integer multiples of the spacing, including zero and negative multiples.
- The paint covers every position from low through high, including both ends. If low exceeds high, nothing is painted.
- The start and paint limits are integers between −1000 and 1000. The spacing is an integer between 1 and 40.
