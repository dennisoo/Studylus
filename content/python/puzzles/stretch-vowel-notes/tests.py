def run(mod, case):
    case("stretch('')", lambda: mod.stretch(''), '')
    case("stretch('b!?')", lambda: mod.stretch('b!?'), 'b!?')
    case("stretch('aAa')", lambda: mod.stretch('aAa'), 'aAa')
    case("stretch('aEaEe')", lambda: mod.stretch('aEaEe'), 'aEaaEEe')
    case("stretch('e!ee')", lambda: mod.stretch('e!ee'), 'e!eeeee')
    case("stretch('éaé')", lambda: mod.stretch('éaé'), 'éaé')
    case("stretch('ioio')", lambda: mod.stretch('ioio'), 'ioiioo')
    case("stretch('AaAA')", lambda: mod.stretch('AaAA'), 'AaAAA')
