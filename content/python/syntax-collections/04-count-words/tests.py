def run(mod, case):
    case("count_words(['go', 'py', 'go'])", lambda: mod.count_words(["go", "py", "go"]), {"go": 2, "py": 1})
    case("count_words([])", lambda: mod.count_words([]), {})
    case("count_words(['a', 'a', 'a'])", lambda: mod.count_words(["a", "a", "a"]), {"a": 3})
