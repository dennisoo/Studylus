import numpy as np


def zero_prefix(arr, k):
    result = np.array(arr, copy=True)
    result[:k] = 0
    return result.tolist()
