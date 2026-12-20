def run(mod, case):
    case("seat_zero_history([1, 12, -1])", lambda: mod.seat_zero_history([1, 12, -1]), '110')
    case("seat_zero_history([1, -1, -1])", lambda: mod.seat_zero_history([1, -1, -1]), '101')
    case("seat_zero_history([-1, 0])", lambda: mod.seat_zero_history([-1, 0]), '00')
    case("seat_zero_history([])", lambda: mod.seat_zero_history([]), '')
    case("seat_zero_history([1, 12, -2, -1])", lambda: mod.seat_zero_history([1, 12, -2, -1]), '1110')
    case("seat_zero_history([1, -2, -1, -1])", lambda: mod.seat_zero_history([1, -2, -1, -1]), '1101')
    case("seat_zero_history([2, 2, -1])", lambda: mod.seat_zero_history([2, 2, -1]), '202')
    case("seat_zero_history([1, 2, -1])", lambda: mod.seat_zero_history([1, 2, -1]), '122')
