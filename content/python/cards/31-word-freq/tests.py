def run(mod, case):
    case("word_freq('Go py go')", lambda: mod.word_freq("Go py go"), {"go": 2, "py": 1})
    case("word_freq('   ')", lambda: mod.word_freq("   "), {})
