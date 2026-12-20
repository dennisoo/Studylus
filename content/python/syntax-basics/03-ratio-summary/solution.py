def ratio_summary(a, b):
    if b == 0:
        return "undefined"
    return f"{a // b} (rem {a % b})"
