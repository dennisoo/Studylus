def run(mod, case):
    case("distinct_lengths(['hi', 'to', 'python', 'a'])", lambda: mod.distinct_lengths(["hi", "to", "python", "a"]), [1, 2, 6])
    case("distinct_lengths([])", lambda: mod.distinct_lengths([]), [])
