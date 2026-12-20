numbers = [2, 5, 8, 12, 16, 23, 38]
wanted = 16
low = 0
high = len(numbers) - 1
while low <= high:
    middle = (low + high) // 2
    print(numbers[middle])
    if numbers[middle] == wanted:
        break
    if numbers[middle] < wanted:
        low = middle + 1
    else:
        high = middle - 1
