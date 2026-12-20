def run(mod, case):
    case("group_by_first(['ant', 'bat', 'axe'])", lambda: mod.group_by_first(["ant", "bat", "axe"]), {"a": ["ant", "axe"], "b": ["bat"]})
    case("group_by_first([])", lambda: mod.group_by_first([]), {})
    case("group_by_first(['', 'cat'])", lambda: mod.group_by_first(["", "cat"]), {"c": ["cat"]})
