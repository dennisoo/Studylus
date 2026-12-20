def countdown(n):
    while n > 0:
        yield n
        n -= 1


numbers = countdown(3)
print(next(numbers))
print(list(numbers))
