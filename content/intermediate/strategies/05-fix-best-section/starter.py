def best_section(numbers):
    if len(numbers) == 1:
        return numbers[0]
    middle = len(numbers) // 2
    left = best_section(numbers[:middle])
    right = best_section(numbers[middle:])
    return max(left, right)
