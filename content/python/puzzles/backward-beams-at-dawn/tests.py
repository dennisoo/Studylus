def run(mod, case):
    case("beam_cell_counts(['#.#'], [0, 2, 0])", lambda: mod.beam_cell_counts(['#.#'], [0, 2, 0]), [2])
    case("beam_cell_counts(['###'], [0, 0, 2])", lambda: mod.beam_cell_counts(['###'], [0, 0, 2]), [3])
    case("beam_cell_counts(['.#'], [0, 0, 1])", lambda: mod.beam_cell_counts(['.#'], [0, 0, 1]), [1])
    case("beam_cell_counts(['#.'], [0, 1, 0])", lambda: mod.beam_cell_counts(['#.'], [0, 1, 0]), [1])
    case("beam_cell_counts(['#.'], [0, 0, 0])", lambda: mod.beam_cell_counts(['#.'], [0, 0, 0]), [1])
    case("beam_cell_counts(['....'], [0, 3, 1])", lambda: mod.beam_cell_counts(['....'], [0, 3, 1]), [3])
    case("beam_cell_counts([], [])", lambda: mod.beam_cell_counts([], []), [])
