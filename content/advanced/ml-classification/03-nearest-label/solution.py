def nearest_label(points, labels, new_point):
    distances = [
        (x - new_point[0]) ** 2 + (y - new_point[1]) ** 2 for x, y in points
    ]
    return labels[distances.index(min(distances))]
