def run(mod, case):
    case("scale_both([10, 20, 30], [100, 40])", lambda: mod.scale_both([10, 20, 30], [100, 40]), ([-1.22, 0.0, 1.22], [9.8, 2.45]))
    case("scale_both([1, 3], [5])", lambda: mod.scale_both([1, 3], [5]), ([-1.0, 1.0], [3.0]))
    case("scale_both([2, 4, 6, 8], [20])", lambda: mod.scale_both([2, 4, 6, 8], [20]), ([-1.34, -0.45, 0.45, 1.34], [6.71]))
    case("scale_both([5, 5], [7])", lambda: mod.scale_both([5, 5], [7]), ([0.0, 0.0], [2.0]))
