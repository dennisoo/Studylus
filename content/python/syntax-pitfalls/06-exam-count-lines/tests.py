def run(mod, case):
    case("count_non_empty_lines('a\\n\\n  \\nb')", lambda: mod.count_non_empty_lines("a\n\n  \nb"), 2)
    case("count_non_empty_lines('')", lambda: mod.count_non_empty_lines(""), 0)
    case("count_non_empty_lines('   \\n\\t')", lambda: mod.count_non_empty_lines("   \n\t"), 0)
