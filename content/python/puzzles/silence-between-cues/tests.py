def run(mod, case):
    case("blank_gaps_between_cues('a//B')", lambda: mod.blank_gaps_between_cues('a//B'), [1])
    case("blank_gaps_between_cues('a/A/B//c')", lambda: mod.blank_gaps_between_cues('a/A/B//c'), [0, 1])
    case("blank_gaps_between_cues('//a//')", lambda: mod.blank_gaps_between_cues('//a//'), [])
    case("blank_gaps_between_cues('')", lambda: mod.blank_gaps_between_cues(''), [])
    case("blank_gaps_between_cues('B///c//D')", lambda: mod.blank_gaps_between_cues('B///c//D'), [2, 1])
    case("blank_gaps_between_cues('a//b')", lambda: mod.blank_gaps_between_cues('a//b'), [])
    case("blank_gaps_between_cues('AA/a')", lambda: mod.blank_gaps_between_cues('AA/a'), [0])
