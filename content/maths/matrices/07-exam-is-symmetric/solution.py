def is_symmetric(m):
    if len(m) != len(m[0]):
        return False
    size = len(m)
    return all(m[i][j] == m[j][i] for i in range(size) for j in range(size))
