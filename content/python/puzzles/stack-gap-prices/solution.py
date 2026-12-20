def valid_exchange_count(first_stack, second_stack):
    lower = max(0, (first_stack - 8 + 2) // 3, (2 - second_stack + 2) // 3)
    upper = min((first_stack - 2) // 3, (8 - second_stack) // 3)
    return max(0, upper - lower + 1)
