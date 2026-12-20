def run(mod, case):
    case("get_extension('v1.2/README')", lambda: mod.get_extension("v1.2/README"), "")
    case("get_extension('src/Report.JSON')", lambda: mod.get_extension("src/Report.JSON"), ".json")
    case("get_extension('.gitignore')", lambda: mod.get_extension(".gitignore"), "")
    case("get_extension('archive.tar.GZ')", lambda: mod.get_extension("archive.tar.GZ"), ".gz")
