def run(mod, case):
    case("min_patch_cost('x.x')", lambda: mod.min_patch_cost('x.x'), 3)
    case("min_patch_cost('xx#xx')", lambda: mod.min_patch_cost('xx#xx'), 4)
    case("min_patch_cost('.x')", lambda: mod.min_patch_cost('.x'), 2)
    case("min_patch_cost('')", lambda: mod.min_patch_cost(''), 0)
    case("min_patch_cost('x')", lambda: mod.min_patch_cost('x'), -1)
    case("min_patch_cost('x#x')", lambda: mod.min_patch_cost('x#x'), -1)
    case("min_patch_cost('xxx')", lambda: mod.min_patch_cost('xxx'), -1)
    case("min_patch_cost('.xx.')", lambda: mod.min_patch_cost('.xx.'), 2)
