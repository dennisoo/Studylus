base = 100


def scale(n, factor=2):
    base = n * factor
    return base


print(scale(6), scale(5, factor=4), base)
