`count_rebate_windows(weights)` takes a list of nonnegative weights. Return the number of nonempty contiguous slices of `weights` whose sum is at most 5 after subtracting their greatest weight once. Count slices by their positions, even if they contain the same values. If the greatest weight appears twice, the second copy still counts. The empty list gives 0. There are at most 10,000 weights.

The code below gives wrong results for some inputs. Find the bug and fix it.
