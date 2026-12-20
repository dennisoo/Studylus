def run(mod, case):
    case("first_pod_seat('.#.')", lambda: mod.first_pod_seat('.#.'), 0)
    case("first_pod_seat('x.#.x')", lambda: mod.first_pod_seat('x.#.x'), -1)
    case("first_pod_seat('x.#.x.#.')", lambda: mod.first_pod_seat('x.#.x.#.'), 5)
    case("first_pod_seat('')", lambda: mod.first_pod_seat(''), -1)
    case("first_pod_seat('x.#.')", lambda: mod.first_pod_seat('x.#.'), 1)
    case("first_pod_seat('.#.x')", lambda: mod.first_pod_seat('.#.x'), 0)
    case("first_pod_seat('.#.#.')", lambda: mod.first_pod_seat('.#.#.'), 0)
    case("first_pod_seat('...')", lambda: mod.first_pod_seat('...'), -1)
