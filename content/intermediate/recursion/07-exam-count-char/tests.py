def run(mod, case):
    case("count_char('banana', 'a')", lambda: mod.count_char("banana", "a"), 3)
    case("count_char('', 'a')", lambda: mod.count_char("", "a"), 0)
    case("count_char('hello', 'z')", lambda: mod.count_char("hello", "z"), 0)
    case("count_char('aaa', 'a')", lambda: mod.count_char("aaa", "a"), 3)
