import math


def closest(point, others):
    best = 0
    best_distance = math.dist(point, others[0])
    for index, other in enumerate(others):
        distance = math.dist(point, other)
        if distance < best_distance:
            best, best_distance = index, distance
    return best
