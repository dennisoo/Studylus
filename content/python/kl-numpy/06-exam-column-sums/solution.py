import numpy as np


def column_sums(matrix):
    arr = np.asarray(matrix, dtype=int)
    if arr.size == 0:
        return []
    return arr.sum(axis=0).tolist()
