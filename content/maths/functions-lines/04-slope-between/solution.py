def slope_between(p, q):
    run = q[0] - p[0]
    if run == 0:
        raise ValueError("vertical line")
    return (q[1] - p[1]) / run
