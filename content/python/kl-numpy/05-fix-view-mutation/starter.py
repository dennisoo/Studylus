import numpy as np


def zero_prefix(arr, k):
    window = arr[:k]
    window[:] = 0
    return arr.tolist()
