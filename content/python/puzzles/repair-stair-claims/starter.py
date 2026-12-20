def offsetting_step_pairs(heights):
    earlier = [0] * 4
    total = 0
    for j in range(2, len(heights)):
        earlier[heights[j - 2] % 4] += 1
        gain = 5 - heights[j] % 5
        if gain < len(earlier):
            total += earlier[gain]
    return total
