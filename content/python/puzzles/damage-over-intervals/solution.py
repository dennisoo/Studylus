def count_valid_splits(total, fee_sum, max_diff):
    middle = 6 * total - 15 * fee_sum
    count = 0
    for subtotal in range(max(0, middle - 11), min(total, middle + 11) + 1):
        first = (subtotal + 1) // 3
        second = (2 * (total - subtotal) + 2) // 5
        if first + second == fee_sum and abs(first - second) <= max_diff:
            count += 1
    return count
