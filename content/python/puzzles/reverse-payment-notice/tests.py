def run(mod, case):
    case("notices([3, -3, -3, 3])", lambda: mod.notices([3, -3, -3, 3]), [1, 2, 3])
    case("notices([-2, 0, 2])", lambda: mod.notices([-2, 0, 2]), [])
    case("notices([2, -2, 0, -2, 2])", lambda: mod.notices([2, -2, 0, -2, 2]), [1, 4])
    case("notices([0, 0])", lambda: mod.notices([0, 0]), [])
    case("notices([-4, 4, 4])", lambda: mod.notices([-4, 4, 4]), [1, 2])
    case("notices([])", lambda: mod.notices([]), [])
