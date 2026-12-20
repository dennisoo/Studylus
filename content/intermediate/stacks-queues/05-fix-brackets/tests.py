def run(mod, case):
    case("is_balanced(\"(a[b])\")", lambda: mod.is_balanced("(a[b])"), True)
    case("is_balanced(\"((\")", lambda: mod.is_balanced("(("), False)
    case("is_balanced(\"([)]\")", lambda: mod.is_balanced("([)]"), False)
    case("is_balanced(\")(\")", lambda: mod.is_balanced(")("), False)
    case("is_balanced(\"\")", lambda: mod.is_balanced(""), True)
    case("is_balanced(\"[]()\")", lambda: mod.is_balanced("[]()"), True)
    case("is_balanced(\"a)\")", lambda: mod.is_balanced("a)"), False)
