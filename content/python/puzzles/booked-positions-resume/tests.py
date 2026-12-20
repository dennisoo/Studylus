def run(mod, case):
    case("free_slot_reports([1, -1, 1])", lambda: mod.free_slot_reports([1, -1, 1]), [1, 2])
    case("free_slot_reports([-2, 2])", lambda: mod.free_slot_reports([-2, 2]), [3])
    case("free_slot_reports([-20000, 0])", lambda: mod.free_slot_reports([-20000, 0]), [19999])
    case("free_slot_reports([])", lambda: mod.free_slot_reports([]), [])
    case("free_slot_reports([-1, -1, 1])", lambda: mod.free_slot_reports([-1, -1, 1]), [2])
    case("free_slot_reports([-1, 20000])", lambda: mod.free_slot_reports([-1, 20000]), [0])
    case("free_slot_reports([0])", lambda: mod.free_slot_reports([0]), [20000])
