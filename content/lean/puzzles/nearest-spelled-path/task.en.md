Given the letters available at each position, `markedRuns slots mark runs` counts different strings with the requested first hash and number of vowel runs.
- Pick one character from each slot in order. Repeated choices in a slot count only once.
- The first '#' must occur at zero-based position mark. A missing position or an empty slot gives 0.
- A vowel run is a whole block of consecutive lowercase vowels (a, e, i, o, u). Other characters end the block.
- There are at most 18 slots, each with at most five characters. Count characters, not bytes.

The code below gives wrong results for some inputs. Find the bug and fix it.
