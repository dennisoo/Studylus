def run(mod, case):
    case("find_spare_ink('abba', 'a')", lambda: mod.find_spare_ink('abba', 'a'), [0, 1])
    case("find_spare_ink('abaa', 'bc')", lambda: mod.find_spare_ink('abaa', 'bc'), [1, 1])
    case("find_spare_ink('abc', 'a')", lambda: mod.find_spare_ink('abc', 'a'), [])
    case("find_spare_ink('', 'a')", lambda: mod.find_spare_ink('', 'a'), [])
    case("find_spare_ink('aaa', 'a')", lambda: mod.find_spare_ink('aaa', 'a'), [])
    case("find_spare_ink('aaaa', 'b')", lambda: mod.find_spare_ink('aaaa', 'b'), [0, 1])
    case("find_spare_ink('aaba', 'b')", lambda: mod.find_spare_ink('aaba', 'b'), [])
    case("find_spare_ink('abca', 'c')", lambda: mod.find_spare_ink('abca', 'c'), [])
