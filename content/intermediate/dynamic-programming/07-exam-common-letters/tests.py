def run(mod, case):
    case("common_length(\"carpet\", \"market\")", lambda: mod.common_length("carpet", "market"), 4)
    case("common_length(\"abc\", \"xyz\")", lambda: mod.common_length("abc", "xyz"), 0)
    case("common_length(\"\", \"abc\")", lambda: mod.common_length("", "abc"), 0)
    case("common_length(\"abc\", \"abc\")", lambda: mod.common_length("abc", "abc"), 3)
    case("common_length(\"abcde\", \"ace\")", lambda: mod.common_length("abcde", "ace"), 3)
    case("common_length(\"ab\", \"ba\")", lambda: mod.common_length("ab", "ba"), 1)
    case("common_length(\"a\", \"aaa\")", lambda: mod.common_length("a", "aaa"), 1)
    case("common_length(\"abab\", \"baba\")", lambda: mod.common_length("abab", "baba"), 3)
    case("common_length(\"aXbYc\", \"abcx\")", lambda: mod.common_length("aXbYc", "abcx"), 3)
    case("common_length(\"A\", \"a\")", lambda: mod.common_length("A", "a"), 0)
    case("common_length(\"stone\", \"longest\")", lambda: mod.common_length("stone", "longest"), 3)
    case("common_length(\"azbcx\", \"axbcz\")", lambda: mod.common_length("azbcx", "axbcz"), 3)


# Input of growing size: the coach compares how the number of steps grows.
def grow(mod, n):
    mod.common_length("ab" * n, "c" * n)
