def run(mod, case):
    case("marker_history('aaba')", lambda: mod.marker_history('aaba'), '0010')
    case("marker_history('bb')", lambda: mod.marker_history('bb'), '00')
    case("marker_history('')", lambda: mod.marker_history(''), '')
    case("marker_history('axb')", lambda: mod.marker_history('axb'), '001')
    case("marker_history('xxa')", lambda: mod.marker_history('xxa'), '000')
    case("marker_history('abxb')", lambda: mod.marker_history('abxb'), '0100')
    case("marker_history('abxa')", lambda: mod.marker_history('abxa'), '0101')
