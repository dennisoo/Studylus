def run(mod, case):
    case("first_coverable_tile('019')", lambda: mod.first_coverable_tile('019'), 1)
    case("first_coverable_tile('017')", lambda: mod.first_coverable_tile('017'), 2)
    case("first_coverable_tile('')", lambda: mod.first_coverable_tile(''), -1)
    case("first_coverable_tile('0')", lambda: mod.first_coverable_tile('0'), 0)
    case("first_coverable_tile('09')", lambda: mod.first_coverable_tile('09'), 0)
    case("first_coverable_tile('08/80')", lambda: mod.first_coverable_tile('08/80'), -1)
    case("first_coverable_tile('01/12')", lambda: mod.first_coverable_tile('01/12'), 0)
    case("first_coverable_tile('0/1/7')", lambda: mod.first_coverable_tile('0/1/7'), 2)
