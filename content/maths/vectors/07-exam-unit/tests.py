def raises(mod, v):
    try:
        mod.unit(v)
    except Exception as error:
        return type(error).__name__
    return "no error"


def run(mod, case):
    case("unit([3, 4])", lambda: mod.unit([3, 4]), [0.6, 0.8])
    case("unit([0, 0, 5])", lambda: mod.unit([0, 0, 5]), [0.0, 0.0, 1.0])
    case("unit([-2, 0])", lambda: mod.unit([-2, 0]), [-1.0, 0.0])
    case("unit([1, 1])", lambda: mod.unit([1, 1]), [0.707, 0.707])
    case("unit([-3, -4])", lambda: mod.unit([-3, -4]), [-0.6, -0.8])
    case("unit([7])", lambda: mod.unit([7]), [1.0])
    case("unit([2, 3, 6])", lambda: mod.unit([2, 3, 6]), [0.286, 0.429, 0.857])
    case("unit([0, 0]) raises", lambda: raises(mod, [0, 0]), "ValueError")
    case("unit([0]) raises", lambda: raises(mod, [0]), "ValueError")

    def keeps_input():
        v = [3, 4]
        result = mod.unit(v)
        return [result, v]

    case("Input stays unchanged", keeps_input, [[0.6, 0.8], [3, 4]])
