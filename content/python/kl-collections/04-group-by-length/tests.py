def run(mod, case):
    case("group_by_length(['hi', 'sun', 'go'])", lambda: mod.group_by_length(["hi", "sun", "go"]), {2: ["hi", "go"], 3: ["sun"]})
    case("group_by_length([])", lambda: mod.group_by_length([]), {})
    case("group_by_length(['a', 'bb', 'c', 'dd'])", lambda: mod.group_by_length(["a", "bb", "c", "dd"]), {1: ["a", "c"], 2: ["bb", "dd"]})
