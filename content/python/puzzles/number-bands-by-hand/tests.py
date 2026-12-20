def run(mod, case):
    case("vertical_peak_counts('25/13')", lambda: mod.vertical_peak_counts('25/13'), [2, 0])
    case("vertical_peak_counts('1//1')", lambda: mod.vertical_peak_counts('1//1'), [1, 0, 1])
    case("vertical_peak_counts('3/3')", lambda: mod.vertical_peak_counts('3/3'), [0, 0])
    case("vertical_peak_counts('')", lambda: mod.vertical_peak_counts(''), [])
    case("vertical_peak_counts('3')", lambda: mod.vertical_peak_counts('3'), [1])
    case("vertical_peak_counts('123/4')", lambda: mod.vertical_peak_counts('123/4'), [2, 1])
    case("vertical_peak_counts('/0')", lambda: mod.vertical_peak_counts('/0'), [0, 1])
