def run(mod, case):
    case("first_echo_index('abca')", lambda: mod.first_echo_index('abca'), 3)
    case("first_echo_index('abba')", lambda: mod.first_echo_index('abba'), -1)
    case("first_echo_index('aaba')", lambda: mod.first_echo_index('aaba'), -1)
    case("first_echo_index('')", lambda: mod.first_echo_index(''), -1)
    case("first_echo_index('xyzabca')", lambda: mod.first_echo_index('xyzabca'), 6)
    case("first_echo_index('abcb')", lambda: mod.first_echo_index('abcb'), -1)
    case("first_echo_index('abcdba')", lambda: mod.first_echo_index('abcdba'), 4)
    case("first_echo_index('abcab')", lambda: mod.first_echo_index('abcab'), 3)
