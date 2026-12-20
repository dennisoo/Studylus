def run(mod, case):
    case("clip_normalize([-2, 0, 4, 10], 8)", lambda: mod.clip_normalize([-2, 0, 4, 10], 8), [0.0, 0.0, 0.5, 1.0])
    case("clip_normalize([], 4)", lambda: mod.clip_normalize([], 4), [])
    case("clip_normalize([1, 2, 3], 4)", lambda: mod.clip_normalize([1, 2, 3], 4), [0.25, 0.5, 0.75])
