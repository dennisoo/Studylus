def run(mod, case):
    case("level_order(Node(8, Node(3, Node(1), Node(6)), Node(10)))", lambda: mod.level_order(mod.Node(8, mod.Node(3, mod.Node(1), mod.Node(6)), mod.Node(10))), [8, 3, 10, 1, 6])
    case("level_order(None)", lambda: mod.level_order(None), [])
    case("level_order(Node(4))", lambda: mod.level_order(mod.Node(4)), [4])
    case("level_order(Node(1, Node(2, Node(4)), Node(3, None, Node(5, Node(6)))))", lambda: mod.level_order(mod.Node(1, mod.Node(2, mod.Node(4)), mod.Node(3, None, mod.Node(5, mod.Node(6))))), [1, 2, 3, 4, 5, 6])
    case("level_order(Node(1, None, Node(2, Node(3))))", lambda: mod.level_order(mod.Node(1, None, mod.Node(2, mod.Node(3)))), [1, 2, 3])
