def run(mod, case):
    case("clean_lines('  a \\n\\n b  ')", lambda: mod.clean_lines("  a \n\n b  "), ["a", "b"])
    case("clean_lines('   ')", lambda: mod.clean_lines("   "), [])
    case("clean_lines('')", lambda: mod.clean_lines(""), [])
