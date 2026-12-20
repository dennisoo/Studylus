def run(mod, case):
    case("board_color_differences('a', 'b', 0, 0)", lambda: mod.board_color_differences('a', 'b', 0, 0), [0, 0, 1])
    case("board_color_differences('a', '.a', 0, -1)", lambda: mod.board_color_differences('a', '.a', 0, -1), [0, 0, 0])
    case("board_color_differences('a', 'a', 1, 0)", lambda: mod.board_color_differences('a', 'a', 1, 0), [1, 1, 0])
    case("board_color_differences('', '', 0, 0)", lambda: mod.board_color_differences('', '', 0, 0), [0, 0, 0])
    case("board_color_differences('ab', 'ba', 0, 0)", lambda: mod.board_color_differences('ab', 'ba', 0, 0), [0, 0, 2])
    case("board_color_differences('a/b', 'ba', 1, 0)", lambda: mod.board_color_differences('a/b', 'ba', 1, 0), [1, 1, 0])
    case("board_color_differences('a', 'b', -1, -1)", lambda: mod.board_color_differences('a', 'b', -1, -1), [1, 1, 0])
