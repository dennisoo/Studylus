def run(mod, case):
    case("new_alarm_masks([1, 3])", lambda: mod.new_alarm_masks([1, 3]), [1, 2])
    case("new_alarm_masks([3, 3])", lambda: mod.new_alarm_masks([3, 3]), [1, 0])
    case("new_alarm_masks([0, 7])", lambda: mod.new_alarm_masks([0, 7]), [0, 5])
    case("new_alarm_masks([])", lambda: mod.new_alarm_masks([]), [])
    case("new_alarm_masks([2, 3])", lambda: mod.new_alarm_masks([2, 3]), [2, 1])
    case("new_alarm_masks([3, 0, 2])", lambda: mod.new_alarm_masks([3, 0, 2]), [1, 0, 2])
    case("new_alarm_masks([6, 7])", lambda: mod.new_alarm_masks([6, 7]), [6, 1])
