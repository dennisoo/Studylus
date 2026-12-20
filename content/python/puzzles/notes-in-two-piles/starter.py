def ways(a, b):
    saved = {}

    def count(i, j, previous):
        if i == len(a) and j == len(b):
            return 1
        state = (i, j)
        if state not in saved:
            total = 0
            if i < len(a) and a[i] != previous:
                total += count(i + 1, j, a[i])
            if j < len(b) and b[j] != previous:
                total += count(i, j + 1, b[j])
            saved[state] = total
        return saved[state]

    return count(0, 0, None)
