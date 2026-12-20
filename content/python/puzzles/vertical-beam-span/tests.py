def run(mod, case):
    case("glow(['.#', '..'])", lambda: mod.glow(['.#', '..']), 1)
    case("glow(['.', '#', '.'])", lambda: mod.glow(['.', '#', '.']), 2)
    case("glow([])", lambda: mod.glow([]), 0)
    case("glow([''])", lambda: mod.glow(['']), 0)
    case("glow(['...'])", lambda: mod.glow(['...']), 0)
    case("glow(['##', '##'])", lambda: mod.glow(['##', '##']), 0)
    case("glow(['#', '.', '#'])", lambda: mod.glow(['#', '.', '#']), 0)
    case("glow(['#.', '#.'])", lambda: mod.glow(['#.', '#.']), 0)
