`gapCredit values` returns the largest credit from a contiguous slice with at least three entries. Choose exactly one entry strictly inside the slice and remove it. The credit is the sum of the remaining entries minus the absolute difference between the two neighbors of the removed entry. Return `none` when no slice qualifies.

The code below gives wrong results for some inputs. Find the bug and fix it.
