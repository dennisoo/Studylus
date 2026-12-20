`ringCount(time, first, pause)` gets a time limit, the delay before the first ring, and an extra pause. Return how many rings occur by the limit.
- Each new delay is twice the previous delay plus the pause. It starts when the previous ring sounds.
- Count a ring exactly at the time limit. There is no ring at time zero.
- Inputs are integers. Time ranges from 0 to a billion, the first delay from 1 to 1000 and the pause from 0 to 1000.
