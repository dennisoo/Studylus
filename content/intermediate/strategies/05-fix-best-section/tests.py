def run(mod, case):
    case("best_section([4, -1, 3, -9, 5])", lambda: mod.best_section([4, -1, 3, -9, 5]), 6)
    case("best_section([5])", lambda: mod.best_section([5]), 5)
    case("best_section([-3, -1, -2])", lambda: mod.best_section([-3, -1, -2]), -1)
    case("best_section([1, 2, 3, 4])", lambda: mod.best_section([1, 2, 3, 4]), 10)
    case("best_section([2, -1, 3])", lambda: mod.best_section([2, -1, 3]), 4)
    case("best_section([4, -5, 3])", lambda: mod.best_section([4, -5, 3]), 4)
    case("best_section([-2, 1, -3, 4, -1, 2, 1, -5, 4])", lambda: mod.best_section([-2, 1, -3, 4, -1, 2, 1, -5, 4]), 6)
    case("best_section([0, 0])", lambda: mod.best_section([0, 0]), 0)
    case("best_section([3, -2, 5, -10, 6])", lambda: mod.best_section([3, -2, 5, -10, 6]), 6)
    case("best_section([-4, 6, 7, -9])", lambda: mod.best_section([-4, 6, 7, -9]), 13)
    case("best_section([-1, 0])", lambda: mod.best_section([-1, 0]), 0)

    def keeps_input():
        value = [2, 3]
        result = mod.best_section(value)
        return [result, value]

    case("Input stays unchanged", keeps_input, [5, [2, 3]])
