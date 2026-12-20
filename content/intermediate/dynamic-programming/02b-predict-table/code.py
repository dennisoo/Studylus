costs = [2, 7, 3, 1, 4]
best = [0] * 5
best[0] = costs[0]
best[1] = costs[1]
for i in range(2, 5):
    best[i] = costs[i] + min(best[i - 1], best[i - 2])
for value in best:
    print(value)
