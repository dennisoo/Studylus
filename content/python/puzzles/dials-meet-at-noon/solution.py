def meet(a, b):
    from math import lcm

    def opened(t, dial):
        period, start, width = dial
        return (t - start) % period < width

    for tick in range(lcm(a[0], b[0])):
        if all(opened(t, dial) for t in (tick, tick + 1) for dial in (a, b)):
            return tick
    return -1
