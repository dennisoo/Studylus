Use `restPrefix route limit` to find the longest prefix with total fuel use at most `limit`. Each entry gives signed fuel use and whether there is a marked rest stop. Negative values recharge fuel. The prefix must contain exactly one marked stop, strictly between its first and last entries. Return its length or `none` if no prefix qualifies. Shorter prefixes may exceed the limit even when longer ones qualify.

The code below gives wrong results for some inputs. Find the bug and fix it.
