def run(mod, case):
    case("recorded_samples('psss')", lambda: mod.recorded_samples('psss'), 1)
    case("recorded_samples('psps')", lambda: mod.recorded_samples('psps'), 0)
    case("recorded_samples('ss')", lambda: mod.recorded_samples('ss'), 2)
    case("recorded_samples('')", lambda: mod.recorded_samples(''), 0)
    case("recorded_samples('pps')", lambda: mod.recorded_samples('pps'), 0)
    case("recorded_samples('spss')", lambda: mod.recorded_samples('spss'), 1)
    case("recorded_samples('pspsss')", lambda: mod.recorded_samples('pspsss'), 1)
