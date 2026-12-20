def run(mod, case):
    case("first_valid_lap('24', '4422')", lambda: mod.first_valid_lap('24', '4422'), [1, 1])
    case("first_valid_lap('132', '112233')", lambda: mod.first_valid_lap('132', '112233'), [-1, 0])
    case("first_valid_lap('2', '13')", lambda: mod.first_valid_lap('2', '13'), [])
    case("first_valid_lap('', '')", lambda: mod.first_valid_lap('', ''), [])
    case("first_valid_lap('2', '22')", lambda: mod.first_valid_lap('2', '22'), [1, 0])
    case("first_valid_lap('32', '1134')", lambda: mod.first_valid_lap('32', '1134'), [])
    case("first_valid_lap('234', '223344')", lambda: mod.first_valid_lap('234', '223344'), [1, 0])
