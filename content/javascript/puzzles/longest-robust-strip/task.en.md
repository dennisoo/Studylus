`steadyStrip(top, bottom)` takes two equal-length rows of characters. Return the longest number of consecutive columns you can read under these rules.

- At even column indices starting from zero you must read 0; at odd indices you must read 1. The requirement uses the whole row's indices, not the start of your strip.
- Start in either row. You may change rows between adjacent columns at most once.
- Each character is 0, 1 or a dash. A dash never matches. Empty rows or no matches give zero. Each row has at most 200,000 characters.

The code below gives wrong results for some inputs. Find the bug and fix it.
