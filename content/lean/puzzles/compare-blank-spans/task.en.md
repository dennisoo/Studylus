Given two strings, `gapOrder left right` returns -1, 0 or 1 to compare their first runs of ordinary spaces.
- A present run comes before an absent run. Two absent runs tie.
- For two present runs, shorter comes first. If lengths tie, the earlier zero-based character position comes first. Ignore later runs.
- Return -1 when the left string comes first, 1 when the right string comes first, and 0 for a tie. Other whitespace is not an ordinary space.

The code below gives wrong results for some inputs. Find the bug and fix it.
