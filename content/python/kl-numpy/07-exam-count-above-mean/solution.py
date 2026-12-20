import numpy as np


def count_above_mean(values):
    arr = np.asarray(values, dtype=float)
    if arr.size == 0:
        return 0
    return int(np.sum(arr > np.mean(arr)))
