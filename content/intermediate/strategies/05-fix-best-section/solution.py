def best_section(numbers):
    if len(numbers) == 1:
        return numbers[0]
    middle = len(numbers) // 2
    left = best_section(numbers[:middle])
    right = best_section(numbers[middle:])
    return max(left, right, best_start(numbers[:middle][::-1]) + best_start(numbers[middle:]))


def best_start(numbers):
    best = total = numbers[0]
    for number in numbers[1:]:
        total += number
        best = max(best, total)
    return best
