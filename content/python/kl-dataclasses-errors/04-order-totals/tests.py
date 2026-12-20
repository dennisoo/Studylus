def run(mod, case):
    case("summarize_orders([('Ada', 2, 15), ('Ben', 0, 10), ('Ada', 1, 5)])", lambda: mod.summarize_orders([("Ada", 2, 15), ("Ben", 0, 10), ("Ada", 1, 5)]), {"Ada": 35})
    case("summarize_orders([])", lambda: mod.summarize_orders([]), {})
    case("summarize_orders([('Zoe', 3, 0), ('Kai', -1, 20)])", lambda: mod.summarize_orders([("Zoe", 3, 0), ("Kai", -1, 20)]), {"Zoe": 0})
