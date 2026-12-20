def run(mod, case):
    case("split_head_tail([10, 20, 30])", lambda: mod.split_head_tail([10, 20, 30]), (10, [20, 30]))
    case("split_head_tail([9])", lambda: mod.split_head_tail([9]), (9, []))
