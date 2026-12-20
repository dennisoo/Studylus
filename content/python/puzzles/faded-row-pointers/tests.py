def run(mod, case):
    case("rightmost_unshadowed_marks('x../.xx')", lambda: mod.rightmost_unshadowed_marks('x../.xx'), [0, 2])
    case("rightmost_unshadowed_marks('xx/xx')", lambda: mod.rightmost_unshadowed_marks('xx/xx'), [1, -1])
    case("rightmost_unshadowed_marks('./x')", lambda: mod.rightmost_unshadowed_marks('./x'), [-1, 0])
    case("rightmost_unshadowed_marks('')", lambda: mod.rightmost_unshadowed_marks(''), [])
    case("rightmost_unshadowed_marks('x/x/x')", lambda: mod.rightmost_unshadowed_marks('x/x/x'), [0, -1, -1])
    case("rightmost_unshadowed_marks('..x/x..')", lambda: mod.rightmost_unshadowed_marks('..x/x..'), [2, 0])
    case("rightmost_unshadowed_marks('../xx')", lambda: mod.rightmost_unshadowed_marks('../xx'), [-1, 1])
    case("rightmost_unshadowed_marks('.x./..x')", lambda: mod.rightmost_unshadowed_marks('.x./..x'), [1, -1])
