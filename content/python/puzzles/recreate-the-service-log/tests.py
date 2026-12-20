def run(mod, case):
    case("order_service_log([2, -2], [])", lambda: mod.order_service_log([2, -2], []), [0, 1])
    case("order_service_log([-2, 2], [])", lambda: mod.order_service_log([-2, 2], []), [1, 0])
    case("order_service_log([2, -2], [1, 0])", lambda: mod.order_service_log([2, -2], [1, 0]), [])
    case("order_service_log([], [])", lambda: mod.order_service_log([], []), [])
    case("order_service_log([0, -1], [])", lambda: mod.order_service_log([0, -1], []), [])
    case("order_service_log([0, 0], [0, 1, 1, 0])", lambda: mod.order_service_log([0, 0], [0, 1, 1, 0]), [])
    case("order_service_log([2, -2, 0], [0, 1])", lambda: mod.order_service_log([2, -2, 0], [0, 1]), [0, 1, 2])
    case("order_service_log([2, -2, -2, 2], [2, 3])", lambda: mod.order_service_log([2, -2, -2, 2], [2, 3]), [0, 2, 3, 1])
