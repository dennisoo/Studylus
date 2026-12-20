def run(mod, case):
    case("every_second(['a', 'b', 'c', 'd', 'e'])", lambda: mod.every_second(["a", "b", "c", "d", "e"]), ["a", "c", "e"])
    case("every_second([])", lambda: mod.every_second([]), [])
    case("every_second([9])", lambda: mod.every_second([9]), [9])
