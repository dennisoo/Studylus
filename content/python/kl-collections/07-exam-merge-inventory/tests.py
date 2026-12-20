def run(mod, case):
    case("merge_inventory([{'apple': 3, 'pear': 2}, {'apple': -1, 'pear': -2}])", lambda: mod.merge_inventory([{"apple": 3, "pear": 2}, {"apple": -1, "pear": -2}]), {"apple": 2})
    case("merge_inventory([])", lambda: mod.merge_inventory([]), {})
    case("merge_inventory([{'pen': 2}, {'pen': -5, 'book': 4}])", lambda: mod.merge_inventory([{"pen": 2}, {"pen": -5, "book": 4}]), {"book": 4})
