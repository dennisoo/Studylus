def run(mod, case):
    case("word_lengths(['hi', 'code'])", lambda: mod.word_lengths(["hi", "code"]), {"hi": 2, "code": 4})
    case("word_lengths([])", lambda: mod.word_lengths([]), {})
