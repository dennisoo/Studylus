def min_storage_boxes(lower, upper):
    return min(mixed + (lower - mixed + 2) // 3 + (upper - 2 * mixed + 3) // 4
               for mixed in range(min(5, lower, upper // 2) + 1))
