def run(mod, case):
    case("is_anagram('Listen', 'Silent')", lambda: mod.is_anagram("Listen", "Silent"), True)
    case("is_anagram('rat', 'car')", lambda: mod.is_anagram("rat", "car"), False)
    case("is_anagram('aab', 'abb')", lambda: mod.is_anagram("aab", "abb"), False)
    case("is_anagram('Dormitory', 'Dirty room')", lambda: mod.is_anagram("Dormitory", "Dirty room"), True)
