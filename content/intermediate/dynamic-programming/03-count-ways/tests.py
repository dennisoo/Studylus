def run(mod, case):
    case("count_ways(3)", lambda: mod.count_ways(3), 4)
    case("count_ways(0)", lambda: mod.count_ways(0), 1)
    case("count_ways(1)", lambda: mod.count_ways(1), 1)
    case("count_ways(2)", lambda: mod.count_ways(2), 2)
    case("count_ways(4)", lambda: mod.count_ways(4), 7)
    case("count_ways(5)", lambda: mod.count_ways(5), 13)
    case("count_ways(10)", lambda: mod.count_ways(10), 274)
    case("count_ways(16)", lambda: mod.count_ways(16), 10609)


# Input of growing size: the coach compares how the number of steps grows.
def grow(mod, n):
    mod.count_ways(n)
