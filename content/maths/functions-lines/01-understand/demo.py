def line(x):
    return 2 * x + 1


xs = [0, 1, 2, 3]
points = [(x, line(x)) for x in xs]
print(points)
rise = line(3) - line(1)
run = 3 - 1
print(rise / run)
print(line(0))
