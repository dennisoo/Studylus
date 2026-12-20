import numpy as np


def _check(mod, values, k):
    arr = np.array(values)
    out = mod.zero_prefix(arr, k)
    if arr.tolist() != values:
        return f"caller array mutated to {arr.tolist()}"
    return out


def run(mod, case):
    case("zero_prefix(np.array([10, 20, 30, 40]), 2)", lambda: _check(mod, [10, 20, 30, 40], 2), [0, 0, 30, 40])
    case("zero_prefix(np.array([5, 6]), 0)", lambda: _check(mod, [5, 6], 0), [5, 6])
    case("zero_prefix(np.array([7, 8, 9]), 5)", lambda: _check(mod, [7, 8, 9], 5), [0, 0, 0])
