import math

p = [1, 1]
q = [4, 5]
differences = [b - a for a, b in zip(p, q)]
straight = math.sqrt(sum(d * d for d in differences))
city = sum(abs(d) for d in differences)
print(differences, straight, city)

u = [2, 1]
w = [1, 3]
dot = sum(a * b for a, b in zip(u, w))
length_u = math.sqrt(sum(a * a for a in u))
length_w = math.sqrt(sum(a * a for a in w))
print(round(dot / (length_u * length_w), 4))
