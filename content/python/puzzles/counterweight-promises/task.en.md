`counterweight_indices(weights)` takes a list of nonnegative weights. For every neighboring pair, in left-to-right order, report the smallest index outside the pair whose weight, added to both weights, reaches at least 5. Report -1 when the pair already reaches 5 or no such index exists. Use zero-based indices. Return an empty list if there are no pairs.

The code below gives wrong results for some inputs. Find the bug and fix it.
