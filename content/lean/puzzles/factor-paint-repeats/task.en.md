`traceLead runs` gets stretches of a trace as pairs `(ticks, change)`. Return its total lead over a straight trace with the same start and finish.

- Start at height zero. In each stretch, add its signed change once per tick. Ignore stretches of zero ticks.
- Let `T` be the total ticks and `H` the final height. After tick `t` at height `y`, score `T*y - t*H` if positive, otherwise zero. Add all scores.
- An empty trace scores zero. There are at most 200 stretches, each with at most one billion ticks.
