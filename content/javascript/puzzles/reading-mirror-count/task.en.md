`mirrorTicks(start, step, width, center, count)` gets a starting dial position, a signed step, the dial size, a mirror center and a sample count. Return how many sampled positions equal their own reflection.
- Positions wrap into the range 0 through width minus one. The reflection of position x is twice the center minus x, wrapped into that range.
- Sample the starting position first, then move one step before each new sample. Count repeated hits separately. Zero samples gives zero.
- All inputs are integers. Width is 1 to 200; center is a valid position. Start and step are between -1000 and 1000. Count is at most a billion and nonnegative.
