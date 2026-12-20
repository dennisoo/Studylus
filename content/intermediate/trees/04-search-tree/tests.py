def run(mod, case):
    case("contains(Node(8, Node(3, Node(1), Node(6)), Node(10)), 6)", lambda: mod.contains(mod.Node(8, mod.Node(3, mod.Node(1), mod.Node(6)), mod.Node(10)), 6), True)
    case("contains(Node(8, Node(3, Node(1), Node(6)), Node(10)), 7)", lambda: mod.contains(mod.Node(8, mod.Node(3, mod.Node(1), mod.Node(6)), mod.Node(10)), 7), False)
    case("contains(None, 1)", lambda: mod.contains(None, 1), False)
    case("contains(Node(8, Node(3, Node(1), Node(6)), Node(10)), 8)", lambda: mod.contains(mod.Node(8, mod.Node(3, mod.Node(1), mod.Node(6)), mod.Node(10)), 8), True)
    case("contains(Node(8, Node(3, Node(1), Node(6)), Node(10)), 10)", lambda: mod.contains(mod.Node(8, mod.Node(3, mod.Node(1), mod.Node(6)), mod.Node(10)), 10), True)
    case("contains(Node(8, Node(3, Node(1), Node(6)), Node(10)), 1)", lambda: mod.contains(mod.Node(8, mod.Node(3, mod.Node(1), mod.Node(6)), mod.Node(10)), 1), True)
    case("contains(Node(4), 5)", lambda: mod.contains(mod.Node(4), 5), False)
