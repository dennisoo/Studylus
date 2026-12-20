def run(mod, case):
    case("escorted_letter_pairs('a.a/.a.')", lambda: mod.escorted_letter_pairs('a.a/.a.'), 1)
    case("escorted_letter_pairs('aa/aa')", lambda: mod.escorted_letter_pairs('aa/aa'), 0)
    case("escorted_letter_pairs('a.a.a/.a.a.')", lambda: mod.escorted_letter_pairs('a.a.a/.a.a.'), 2)
    case("escorted_letter_pairs('')", lambda: mod.escorted_letter_pairs(''), 0)
    case("escorted_letter_pairs('a.a/a..')", lambda: mod.escorted_letter_pairs('a.a/a..'), 0)
    case("escorted_letter_pairs('aba/.a.')", lambda: mod.escorted_letter_pairs('aba/.a.'), 1)
    case("escorted_letter_pairs('aab/.a.')", lambda: mod.escorted_letter_pairs('aab/.a.'), 0)
    case("escorted_letter_pairs('a.a/a.a/.a.')", lambda: mod.escorted_letter_pairs('a.a/a.a/.a.'), 1)
