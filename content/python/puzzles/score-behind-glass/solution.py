def matching_tens_count(numbers):
    total = 0
    for value in numbers:
        magnitude = abs(value)
        tens = magnitude // 10 % 10
        total += sum(int(digit) > tens for digit in str(magnitude)) == tens
    return total
