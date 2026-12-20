`bookendSpan(text, count, blocked)` returns the greatest length of a contiguous piece that meets all the rules. Return zero if no piece qualifies.

- Its first and last letters must match. A single letter may serve as both ends.
- It must contain exactly `count` different letters. Repeated letters count once.
- No two adjacent letters in the piece may form a listed pair, in that order. Repeated blocked pairs change nothing.
- Text contains at most 120,000 letters from A through F. Each blocked pair has two such letters; count is from 1 to 6. Empty text gives zero.

The code below gives wrong results for some inputs. Find the bug and fix it.
