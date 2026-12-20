def run(mod, case):
    case("largest_wet_tray_area('###/#.e/###')", lambda: mod.largest_wet_tray_area('###/#.e/###'), 1)
    case("largest_wet_tray_area('e##/#.#/###')", lambda: mod.largest_wet_tray_area('e##/#.#/###'), 0)
    case("largest_wet_tray_area('####/#..e/####')", lambda: mod.largest_wet_tray_area('####/#..e/####'), 2)
    case("largest_wet_tray_area('')", lambda: mod.largest_wet_tray_area(''), 0)
    case("largest_wet_tray_area('###/#.#/###')", lambda: mod.largest_wet_tray_area('###/#.#/###'), 0)
    case("largest_wet_tray_area('###/e.e/###')", lambda: mod.largest_wet_tray_area('###/e.e/###'), 0)
    case("largest_wet_tray_area('#e#/#.#/###')", lambda: mod.largest_wet_tray_area('#e#/#.#/###'), 1)
    case("largest_wet_tray_area('###/#.e/#.#/###')", lambda: mod.largest_wet_tray_area('###/#.e/#.#/###'), 2)
