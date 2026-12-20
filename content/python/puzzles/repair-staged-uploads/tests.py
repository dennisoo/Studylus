def run(mod, case):
    case("notes(['a', '[', 'b', '!'])", lambda: mod.notes(['a', '[', 'b', '!']), ['a'])
    case("notes(['[', 'a', '[', ']', '!'])", lambda: mod.notes(['[', 'a', '[', ']', '!']), [])
    case("notes(['[', 'a', '[', '!'])", lambda: mod.notes(['[', 'a', '[', '!']), ['a'])
    case("notes([])", lambda: mod.notes([]), [])
    case("notes(['!', ']', ''])", lambda: mod.notes(['!', ']', '']), [''])
    case("notes(['a', 'a'])", lambda: mod.notes(['a', 'a']), ['a', 'a'])
    case("notes(['[', 'a', ']'])", lambda: mod.notes(['[', 'a', ']']), ['a'])
    case("notes(['[', '[', 'b'])", lambda: mod.notes(['[', '[', 'b']), ['b'])
