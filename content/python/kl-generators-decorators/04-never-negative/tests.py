def count_calls(mod):
    calls = []
    decorated = mod.never_negative(lambda: calls.append(1) or 7)
    before = len(calls)
    decorated()
    return before, len(calls)


def run(mod, case):
    case("never_negative(min)(3, -2)", lambda: mod.never_negative(min)(3, -2), 0)
    case("never_negative(max)(3, 5)", lambda: mod.never_negative(max)(3, 5), 5)
    case("never_negative(int)('-11', base=2)", lambda: mod.never_negative(int)("-11", base=2), 0)
    case("never_negative(int)('11', base=2)", lambda: mod.never_negative(int)("11", base=2), 3)
    case("never_negative(len).__name__", lambda: mod.never_negative(len).__name__, "len")
    case("(calls of the original while decorating, after one call)", lambda: count_calls(mod), (0, 1))
