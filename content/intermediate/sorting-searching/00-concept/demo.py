numbers = [3, 8, 14, 21, 29, 35, 42, 50]
wanted = 42
low = 0
high = len(numbers) - 1
steps = 0
while low <= high:
    middle = (low + high) // 2
    steps += 1
    print("looking at", numbers[middle])
    if numbers[middle] == wanted:
        print("found after", steps, "steps")
        break
    if numbers[middle] < wanted:
        low = middle + 1
    else:
        high = middle - 1
