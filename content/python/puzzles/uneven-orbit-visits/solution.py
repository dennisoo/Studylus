def spots(size, jump, other, moves):
    first = {(t * jump) % size for t in range(min(size, moves + 1))}
    second = {(mark + other) % size for mark in first}
    return len(first & second)
