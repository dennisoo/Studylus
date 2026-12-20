import math


def pairwise(points):
    size = len(points)
    matrix = [[0.0] * size for _ in range(size)]
    for i in range(size):
        for j in range(i + 1, size):
            matrix[i][j] = matrix[j][i] = round(math.dist(points[i], points[j]), 4)
    return matrix
