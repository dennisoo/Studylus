def run(mod, case):
    case("count_levels(Node(5, Node(2), Node(9, Node(7))))", lambda: mod.count_levels(mod.Node(5, mod.Node(2), mod.Node(9, mod.Node(7)))), 3)
    case("count_levels(None)", lambda: mod.count_levels(None), 0)
    case("count_levels(Node(5))", lambda: mod.count_levels(mod.Node(5)), 1)
    case("count_levels(Node(5, Node(2), Node(9)))", lambda: mod.count_levels(mod.Node(5, mod.Node(2), mod.Node(9))), 2)
    case("count_levels(Node(1, None, Node(2, None, Node(3, None, Node(4)))))", lambda: mod.count_levels(mod.Node(1, None, mod.Node(2, None, mod.Node(3, None, mod.Node(4))))), 4)
