def run(mod, case):
    case("max_plus_score('123/456/789')", lambda: mod.max_plus_score('123/456/789'), 25)
    case("max_plus_score('111/111/111')", lambda: mod.max_plus_score('111/111/111'), -1)
    case("max_plus_score('')", lambda: mod.max_plus_score(''), -1)
    case("max_plus_score('12345')", lambda: mod.max_plus_score('12345'), -1)
    case("max_plus_score('122/345/678')", lambda: mod.max_plus_score('122/345/678'), 21)
    case("max_plus_score('121/305/141')", lambda: mod.max_plus_score('121/305/141'), 14)
    case("max_plus_score('1200/3456/7890')", lambda: mod.max_plus_score('1200/3456/7890'), 28)
    case("max_plus_score('1220/4562/7890')", lambda: mod.max_plus_score('1220/4562/7890'), 25)
