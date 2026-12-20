def classify_temp(c):
    if c <= 0:
        return "freezing"
    if c < 25:
        return "mild"
    return "hot"
