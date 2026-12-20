def run(mod, case):
    case("rim(['ab', 'ac'])", lambda: mod.rim(['ab', 'ac']), 1)
    case("rim(['aba', 'aca'])", lambda: mod.rim(['aba', 'aca']), 2)
    case("rim([])", lambda: mod.rim([]), 0)
    case("rim(['a'])", lambda: mod.rim(['a']), 0)
    case("rim(['aa', 'aa'])", lambda: mod.rim(['aa', 'aa']), -1)
    case("rim(['ab', 'ba'])", lambda: mod.rim(['ab', 'ba']), 1)
    case("rim(['abcde', 'abxde'])", lambda: mod.rim(['abcde', 'abxde']), 3)
    case("rim(['abc', 'xyz', 'axc'])", lambda: mod.rim(['abc', 'xyz', 'axc']), 2)
