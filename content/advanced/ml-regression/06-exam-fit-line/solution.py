def fit_line(xs, ys):
    mean_x = sum(xs) / len(xs)
    mean_y = sum(ys) / len(ys)
    together = sum((x - mean_x) * (y - mean_y) for x, y in zip(xs, ys))
    spread = sum((x - mean_x) ** 2 for x in xs)
    slope = together / spread
    return round(slope, 2), round(mean_y - slope * mean_x, 2)
