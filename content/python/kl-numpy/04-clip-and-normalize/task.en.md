Write `clip_normalize(values, max_val)` where `max_val > 0`.

Clamp every entry into `[0, max_val]` (with `np.clip`), divide by `max_val` so results lie in `[0.0, 1.0]`, and return a Python `list[float]`. Return `[]` when `values` is empty.
