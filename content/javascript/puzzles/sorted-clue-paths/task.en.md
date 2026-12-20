`exchangeWord(zero, one, steps)` takes two button maps and a step count. Return the alphabetically first valid button string, or "-" if none exists.

- Two shuttles start at stations 0 and 1, respectively. Press exactly `steps` buttons. A 0 moves each shuttle from its own station i to zero[i]; a 1 uses one[i] instead.
- Finish with the first shuttle at 1 and the second at 0. Exactly one press must move each into the station the other just left. Those two stations must be different.
- Both maps have the same length, 2 to 12, and contain valid zero-based station numbers. The step count is an integer from 0 to 52.
