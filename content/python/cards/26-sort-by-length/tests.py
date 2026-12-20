def run(mod, case):
    case("sort_by_length(['banana', 'pie', 'go'])", lambda: mod.sort_by_length(["banana", "pie", "go"]), ["go", "pie", "banana"])
    case("sort_by_length([])", lambda: mod.sort_by_length([]), [])
    case("sort_by_length(['bb', 'aa', 'c'])", lambda: mod.sort_by_length(["bb", "aa", "c"]), ["c", "bb", "aa"])
