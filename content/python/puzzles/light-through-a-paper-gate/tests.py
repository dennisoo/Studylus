def run(mod, case):
    case("gate_passes('abc.d')", lambda: mod.gate_passes('abc.d'), 'abd')
    case("gate_passes('#a.b')", lambda: mod.gate_passes('#a.b'), 'b')
    case("gate_passes('...')", lambda: mod.gate_passes('...'), '')
    case("gate_passes('')", lambda: mod.gate_passes(''), '')
    case("gate_passes('a.#b.c')", lambda: mod.gate_passes('a.#b.c'), 'ac')
    case("gate_passes('abc')", lambda: mod.gate_passes('abc'), 'ab')
    case("gate_passes('ab#c')", lambda: mod.gate_passes('ab#c'), 'ab')
