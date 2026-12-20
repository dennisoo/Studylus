def run(mod, case):
    case("add([3, 1], [1, 2])", lambda: mod.add([3, 1], [1, 2]), [4, 3])
    case("add([1, 2, 3], [-1, -2, -3])", lambda: mod.add([1, 2, 3], [-1, -2, -3]), [0, 0, 0])
    case("add([0, 0], [5, -7])", lambda: mod.add([0, 0], [5, -7]), [5, -7])
    case("add([4], [-9])", lambda: mod.add([4], [-9]), [-5])
    case("add([], [])", lambda: mod.add([], []), [])
    case("add([1, 2, 3, 4], [10, 20, 30, 40])", lambda: mod.add([1, 2, 3, 4], [10, 20, 30, 40]), [11, 22, 33, 44])

    def keeps_input():
        u, v = [3, 1], [1, 2]
        result = mod.add(u, v)
        return [result, u, v]

    case("Input stays unchanged", keeps_input, [[4, 3], [3, 1], [1, 2]])
