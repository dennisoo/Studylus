def run(mod, case):
    case("count_rotated_panel_pairs('ab')", lambda: mod.count_rotated_panel_pairs('ab'), 1)
    case("count_rotated_panel_pairs('aabb')", lambda: mod.count_rotated_panel_pairs('aabb'), 0)
    case("count_rotated_panel_pairs('aab/..b')", lambda: mod.count_rotated_panel_pairs('aab/..b'), 1)
    case("count_rotated_panel_pairs('')", lambda: mod.count_rotated_panel_pairs(''), 0)
    case("count_rotated_panel_pairs('abc')", lambda: mod.count_rotated_panel_pairs('abc'), 3)
    case("count_rotated_panel_pairs('aba/..b')", lambda: mod.count_rotated_panel_pairs('aba/..b'), 0)
    case("count_rotated_panel_pairs('aaa/bbb')", lambda: mod.count_rotated_panel_pairs('aaa/bbb'), 0)
    case("count_rotated_panel_pairs('a../.../a.b/..b')", lambda: mod.count_rotated_panel_pairs('a../.../a.b/..b'), 0)
