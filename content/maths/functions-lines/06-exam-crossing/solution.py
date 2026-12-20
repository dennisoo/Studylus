def crossing(slope, intercept):
    if slope == 0:
        raise ValueError("flat line")
    return -intercept / slope
