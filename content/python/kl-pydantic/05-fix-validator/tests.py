def run(mod, case):
    case("normalize_code(' ab-12 ')", lambda: mod.normalize_code(' ab-12 '), "AB-12")
    case("normalize_code('X1')", lambda: mod.normalize_code('X1'), "X1")
    case("normalize_code('')", lambda: mod.normalize_code(''), "")
    case("normalize_code('a b')", lambda: mod.normalize_code('a b'), "A B")
    case("Product(code=' ab-12 ').code", lambda: mod.Product(code=" ab-12 ").code, "AB-12")
