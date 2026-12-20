import numpy as np


def clip_normalize(values, max_val):
    arr = np.asarray(values, dtype=float)
    if arr.size == 0:
        return []
    return (np.clip(arr, 0, max_val) / max_val).tolist()
