def transpose(m):
    size = len(m)
    result = []
    for j in range(size):
        result.append([m[i][j] for i in range(size)])
    return result
