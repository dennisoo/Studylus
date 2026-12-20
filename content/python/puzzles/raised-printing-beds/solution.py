def count_printing_grids(specs):
    from math import comb

    top, bottom, *differences = specs
    top_last_min = max(1, top - bottom + sum(differences) + 1)
    first_min = sum(max(1, 1 - diff) for diff in differences)
    spare = top - first_min - top_last_min
    return comb(spare + len(differences), len(differences)) if spare >= 0 else 0
