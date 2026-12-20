def run(mod, case):
    case("values_between(Node(8, Node(3, Node(1), Node(6)), Node(10, None, Node(14))), 3, 10)", lambda: mod.values_between(mod.Node(8, mod.Node(3, mod.Node(1), mod.Node(6)), mod.Node(10, None, mod.Node(14))), 3, 10), [3, 6, 8, 10])
    case("values_between(Node(8, Node(3, Node(1), Node(6)), Node(10, None, Node(14))), 4, 5)", lambda: mod.values_between(mod.Node(8, mod.Node(3, mod.Node(1), mod.Node(6)), mod.Node(10, None, mod.Node(14))), 4, 5), [])
    case("values_between(None, 1, 9)", lambda: mod.values_between(None, 1, 9), [])
    case("values_between(Node(8, Node(3, Node(1), Node(6)), Node(10, None, Node(14))), 0, 20)", lambda: mod.values_between(mod.Node(8, mod.Node(3, mod.Node(1), mod.Node(6)), mod.Node(10, None, mod.Node(14))), 0, 20), [1, 3, 6, 8, 10, 14])
    case("values_between(Node(8, Node(3, Node(1), Node(6)), Node(10, None, Node(14))), 9, 20)", lambda: mod.values_between(mod.Node(8, mod.Node(3, mod.Node(1), mod.Node(6)), mod.Node(10, None, mod.Node(14))), 9, 20), [10, 14])
    case("values_between(Node(8, Node(3, Node(1), Node(6)), Node(10, None, Node(14))), 1, 1)", lambda: mod.values_between(mod.Node(8, mod.Node(3, mod.Node(1), mod.Node(6)), mod.Node(10, None, mod.Node(14))), 1, 1), [1])
