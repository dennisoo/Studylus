from collections import Counter

points = [1, 2, 6, 7, 8]
labels = ["a", "a", "b", "b", "b"]
new = 3
ranked = sorted((abs(p - new), label) for p, label in zip(points, labels))
nearest = [label for _, label in ranked[:3]]
print(nearest)
print(Counter(nearest).most_common(1)[0][0])
