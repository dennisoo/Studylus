def run(mod, case):
    case("count_vowels('Studylus')", lambda: mod.count_vowels("Studylus"), 2)
    case("count_vowels('rhythm')", lambda: mod.count_vowels("rhythm"), 0)
    case("count_vowels('Apple')", lambda: mod.count_vowels("Apple"), 2)
