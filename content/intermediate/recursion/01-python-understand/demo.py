def sum_digits(n):
    if n < 10:
        return n
    last = n % 10
    rest = sum_digits(n // 10)
    return rest + last


print(sum_digits(472))
