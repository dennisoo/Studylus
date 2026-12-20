def run(mod, case):
    case("parse_positive_ints(['10', 'bad', '-2', '0', '4'])", lambda: mod.parse_positive_ints(["10", "bad", "-2", "0", "4"]), [10, 4])
    case("parse_positive_ints([])", lambda: mod.parse_positive_ints([]), [])
    case("parse_positive_ints([' 7 ', '3.5', '', '1'])", lambda: mod.parse_positive_ints([" 7 ", "3.5", "", "1"]), [7, 1])
