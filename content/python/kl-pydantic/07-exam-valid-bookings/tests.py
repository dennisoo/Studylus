def run(mod, case):
    case("valid_bookings([{'start': 9, 'end': 11}, {'start': 5, 'end': 5}, {'start': '13', 'end': '14'}])", lambda: mod.valid_bookings([{'start': 9, 'end': 11}, {'start': 5, 'end': 5}, {'start': '13', 'end': '14'}]), [(9, 11), (13, 14)])
    case("valid_bookings([])", lambda: mod.valid_bookings([]), [])
    case("valid_bookings([{'start': 0, 'end': 24}])", lambda: mod.valid_bookings([{'start': 0, 'end': 24}]), [(0, 24)])
    case("valid_bookings([{'start': -1, 'end': 3}, {'start': 20, 'end': 25}, {'start': 8, 'end': 7}])", lambda: mod.valid_bookings([{'start': -1, 'end': 3}, {'start': 20, 'end': 25}, {'start': 8, 'end': 7}]), [])
    case("valid_bookings([{'start': 9}, {'start': 'early', 'end': 10}, {'start': 1, 'end': 2}])", lambda: mod.valid_bookings([{'start': 9}, {'start': 'early', 'end': 10}, {'start': 1, 'end': 2}]), [(1, 2)])
