def run(mod, case):
    case("smallest_triangle_leg('a.b/.m./c..')", lambda: mod.smallest_triangle_leg('a.b/.m./c..'), 2)
    case("smallest_triangle_leg('a.c/.m./b..')", lambda: mod.smallest_triangle_leg('a.c/.m./b..'), -1)
    case("smallest_triangle_leg('')", lambda: mod.smallest_triangle_leg(''), -1)
    case("smallest_triangle_leg('c.a/.m./..b')", lambda: mod.smallest_triangle_leg('c.a/.m./..b'), 2)
    case("smallest_triangle_leg('a.b/.../c..')", lambda: mod.smallest_triangle_leg('a.b/.../c..'), -1)
    case("smallest_triangle_leg('ab/cm')", lambda: mod.smallest_triangle_leg('ab/cm'), -1)
    case("smallest_triangle_leg('a.b./.m../c...')", lambda: mod.smallest_triangle_leg('a.b./.m../c...'), 2)
