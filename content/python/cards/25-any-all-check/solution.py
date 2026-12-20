def all_in_range(numbers, low, high):
    return all(low <= n <= high for n in numbers)
