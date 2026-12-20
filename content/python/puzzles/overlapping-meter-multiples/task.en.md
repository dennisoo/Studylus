`duet(n, meters)` gets a final tick and a list of meter periods. Return the total score from ticks 1 through n.

- A meter rings at every positive multiple of its period. If exactly two meters ring at a tick, score the distance between their list positions. Otherwise score zero.
- Equal periods are separate meters. An empty list or zero ticks gives zero.
- The final tick is an integer from zero through one trillion. There are at most seven meters; each period is an integer from 1 through 12.

The code below gives wrong results for some inputs. Find the bug and fix it.
