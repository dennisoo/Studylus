`offsetting_step_pairs(heights)` takes a list of nonnegative step heights. Count zero-based index pairs `i` and `j` with `j` at least two greater than `i`. Round the earlier height down to a multiple of four. Round the later height up to a multiple of five. Count the pair when the amount lost by the earlier height equals the amount gained by the later one. Exact multiples change by zero, and two zero changes can form a pair. Count equal heights at different positions separately.

The code below gives wrong results for some inputs. Find the bug and fix it.
