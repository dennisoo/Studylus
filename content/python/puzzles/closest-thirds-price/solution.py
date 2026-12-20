def tune(a, u, b, v):
    candidates = {0, u // a, -(-u // a), v // b, -(-v // b)}
    return min(candidates, key=lambda p: (abs(a * p - u) + abs(b * p - v), abs(p), p))
