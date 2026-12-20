import numpy as np


def to_fahrenheit(celsius):
    arr = np.asarray(celsius, dtype=float)
    return (arr * 9 / 5 + 32).tolist()
