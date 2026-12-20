def run(mod, case):
    case("find_value([[(\"kiwi\", 5), (\"plum\", 4)], [], [], [(\"fig\", 3)]], \"fig\")", lambda: mod.find_value([[("kiwi", 5), ("plum", 4)], [], [], [("fig", 3)]], "fig"), 3)
    case("find_value([[(\"kiwi\", 5), (\"plum\", 4)], [], [], [(\"fig\", 3)]], \"plum\")", lambda: mod.find_value([[("kiwi", 5), ("plum", 4)], [], [], [("fig", 3)]], "plum"), 4)
    case("find_value([[(\"kiwi\", 5), (\"plum\", 4)], [], [], [(\"fig\", 3)]], \"pear\")", lambda: mod.find_value([[("kiwi", 5), ("plum", 4)], [], [], [("fig", 3)]], "pear"), None)
    case("find_value([[(\"kiwi\", 5), (\"plum\", 4)], [], [], [(\"fig\", 3)]], \"lemon\")", lambda: mod.find_value([[("kiwi", 5), ("plum", 4)], [], [], [("fig", 3)]], "lemon"), None)
    case("find_value([[(\"ab\", 1)], [(\"a\", 2), (\"abc\", 3)]], \"abc\")", lambda: mod.find_value([[("ab", 1)], [("a", 2), ("abc", 3)]], "abc"), 3)
    case("find_value([[]], \"x\")", lambda: mod.find_value([[]], "x"), None)
