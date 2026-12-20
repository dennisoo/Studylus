def run(mod, case):
    case("sign_light_rows('a/./b/.')", lambda: mod.sign_light_rows('a/./b/.'), [1, 3])
    case("sign_light_rows('ab/#.')", lambda: mod.sign_light_rows('ab/#.'), [0, 1])
    case("sign_light_rows('')", lambda: mod.sign_light_rows(''), [])
    case("sign_light_rows('##/..')", lambda: mod.sign_light_rows('##/..'), [])
    case("sign_light_rows('a/b')", lambda: mod.sign_light_rows('a/b'), [0, 1])
    case("sign_light_rows('a/./#')", lambda: mod.sign_light_rows('a/./#'), [1])
