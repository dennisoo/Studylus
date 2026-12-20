`zero_prefix(arr, k)` takes a 1D NumPy array `arr` and an integer `k >= 0`. It should return a Python list with the first `k` items set to `0` **without** modifying `arr`.

Right now `window = arr[:k]` mutates the caller's array through a slice view. Fix the bug by working on a copy.
