def run(mod, case):
    case("visible_cells_per_layer('ab/ab')", lambda: mod.visible_cells_per_layer('ab/ab'), [0, 2])
    case("visible_cells_per_layer('ab/b-')", lambda: mod.visible_cells_per_layer('ab/b-'), [1, 1])
    case("visible_cells_per_layer('a/b/a')", lambda: mod.visible_cells_per_layer('a/b/a'), [0, 1, 1])
    case("visible_cells_per_layer('')", lambda: mod.visible_cells_per_layer(''), [])
    case("visible_cells_per_layer('a/-/b')", lambda: mod.visible_cells_per_layer('a/-/b'), [0, 0, 1])
    case("visible_cells_per_layer('a/b/c')", lambda: mod.visible_cells_per_layer('a/b/c'), [1, 1, 1])
    case("visible_cells_per_layer('ab/../-b')", lambda: mod.visible_cells_per_layer('ab/../-b'), [0, 0, 1])
