def meet(line1, line2):
    slope1, intercept1 = line1
    slope2, intercept2 = line2
    if slope1 == slope2:
        return None
    x = (intercept2 - intercept1) / (slope1 - slope2)
    return x, slope1 * x + intercept1
