def run(mod, case):
    case("serve_line([\"ana\", \"ben\", \"next\", \"cy\", \"next\"])", lambda: mod.serve_line(["ana", "ben", "next", "cy", "next"]), ["ana", "ben"])
    case("serve_line([\"next\", \"ana\", \"next\"])", lambda: mod.serve_line(["next", "ana", "next"]), ["ana"])
    case("serve_line([])", lambda: mod.serve_line([]), [])
    case("serve_line([\"ana\", \"ben\", \"cy\"])", lambda: mod.serve_line(["ana", "ben", "cy"]), [])
    case("serve_line([\"ana\", \"next\", \"next\", \"ben\", \"next\"])", lambda: mod.serve_line(["ana", "next", "next", "ben", "next"]), ["ana", "ben"])
