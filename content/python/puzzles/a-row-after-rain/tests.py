def run(mod, case):
    case("count_drained_wet_cells('WD/X.')", lambda: mod.count_drained_wet_cells('WD/X.'), 1)
    case("count_drained_wet_cells('DW/X.')", lambda: mod.count_drained_wet_cells('DW/X.'), 0)
    case("count_drained_wet_cells('DWD/.X.')", lambda: mod.count_drained_wet_cells('DWD/.X.'), 1)
    case("count_drained_wet_cells('')", lambda: mod.count_drained_wet_cells(''), 0)
    case("count_drained_wet_cells('W/X')", lambda: mod.count_drained_wet_cells('W/X'), 0)
    case("count_drained_wet_cells('X./WD')", lambda: mod.count_drained_wet_cells('X./WD'), 1)
    case("count_drained_wet_cells('WD/..')", lambda: mod.count_drained_wet_cells('WD/..'), 0)
    case("count_drained_wet_cells('X/./W')", lambda: mod.count_drained_wet_cells('X/./W'), 0)
