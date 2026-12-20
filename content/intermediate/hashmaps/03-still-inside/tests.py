def run(mod, case):
    case("still_inside([\"ana\", \"ben\", \"ana\"])", lambda: mod.still_inside(["ana", "ben", "ana"]), ["ben"])
    case("still_inside([])", lambda: mod.still_inside([]), [])
    case("still_inside([\"ana\", \"ana\"])", lambda: mod.still_inside(["ana", "ana"]), [])
    case("still_inside([\"cy\", \"ana\", \"ben\", \"cy\", \"cy\"])", lambda: mod.still_inside(["cy", "ana", "ben", "cy", "cy"]), ["ana", "ben", "cy"])
    case("still_inside([\"ben\", \"ana\"])", lambda: mod.still_inside(["ben", "ana"]), ["ana", "ben"])
