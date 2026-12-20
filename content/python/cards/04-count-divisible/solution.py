def count_divisible(numbers, divisor):
    count = 0
    for n in numbers:
        if n % divisor == 0:
            count += 1
    return count
