def dock(heights):
    if not heights:
        return 0
    up = [1] * len(heights)
    down = [1] * len(heights)
    for i in range(len(heights) - 1, -1, -1):
        for step in {1, heights[i]}:
            j = i + step
            if j < len(heights) and heights[j] > heights[i]:
                up[i] = max(up[i], 1 + down[j])
            if j < len(heights) and heights[j] < heights[i]:
                down[i] = max(down[i], 1 + up[j])
    return max(up[0], down[0])
