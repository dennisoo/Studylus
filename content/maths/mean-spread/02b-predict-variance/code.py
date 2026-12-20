values = [1, 2, 3, 4, 5]
mean = sum(values) / len(values)
total = sum((value - mean) ** 2 for value in values)
print(total / len(values))
print(total / (len(values) - 1))
print(round((total / len(values)) ** 0.5, 2))
