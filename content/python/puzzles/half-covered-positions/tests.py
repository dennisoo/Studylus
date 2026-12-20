def run(mod, case):
    case("half_covered_positions('.#/#.')", lambda: mod.half_covered_positions('.#/#.'), [0, 3])
    case("half_covered_positions('###/.../###')", lambda: mod.half_covered_positions('###/.../###'), [])
    case("half_covered_positions('#./..')", lambda: mod.half_covered_positions('#./..'), [])
    case("half_covered_positions('')", lambda: mod.half_covered_positions(''), [])
    case("half_covered_positions('.')", lambda: mod.half_covered_positions('.'), [])
    case("half_covered_positions('#.#/.#./...')", lambda: mod.half_covered_positions('#.#/.#./...'), [3, 5])
    case("half_covered_positions('../#.')", lambda: mod.half_covered_positions('../#.'), [])
