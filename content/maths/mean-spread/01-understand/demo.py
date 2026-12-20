values = [2, 4, 4, 4, 5, 5, 7, 9]
mean = sum(values) / len(values)
distances = [value - mean for value in values]
squares = [distance**2 for distance in distances]
variance = sum(squares) / len(values)
spread = variance**0.5
z_scores = [distance / spread for distance in distances]
print(mean, variance, spread)
print(z_scores)
