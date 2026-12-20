def run(mod, case):
    case("make_grid(2, 3)", lambda: mod.make_grid(2, 3), [[0, 0, 0], [0, 0, 0]])
    case("make_grid(2, 1, fill='.')", lambda: mod.make_grid(2, 1, fill="."), [["."], ["."]])
    def independent_rows():
        grid = mod.make_grid(2, 2)
        grid[0][0] = 9
        return grid
    case("Changing row 0 leaves row 1 untouched", independent_rows, [[9, 0], [0, 0]])
