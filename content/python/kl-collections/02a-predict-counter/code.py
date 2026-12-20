from collections import Counter

counts = Counter(["red", "blue", "red", "green", "red", "blue"])
print(counts["yellow"])
print("yellow" in counts)
print(counts.most_common(2))
