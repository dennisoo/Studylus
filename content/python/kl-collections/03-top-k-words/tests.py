def run(mod, case):
    case("top_k_words(['py', 'go', 'py', 'rs', 'go'], 2)", lambda: mod.top_k_words(["py", "go", "py", "rs", "go"], 2), ["go", "py"])
    case("top_k_words(['a', 'b'], 0)", lambda: mod.top_k_words(["a", "b"], 0), [])
    case("top_k_words([], 3)", lambda: mod.top_k_words([], 3), [])
    case("top_k_words(['b', 'c', 'a', 'c', 'b', 'c'], 2)", lambda: mod.top_k_words(["b", "c", "a", "c", "b", "c"], 2), ["c", "b"])
    case("top_k_words(['x'], -1)", lambda: mod.top_k_words(["x"], -1), [])
