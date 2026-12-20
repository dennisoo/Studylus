def run(mod, case):
    case("safe_lookup({'port': 8080}, 'port')", lambda: mod.safe_lookup({"port": 8080}, "port"), 8080)
    case("safe_lookup({'port': 8080}, 'host')", lambda: mod.safe_lookup({"port": 8080}, "host"), "missing")
    case("safe_lookup({'v': 0}, 'v', fallback=9)", lambda: mod.safe_lookup({"v": 0}, "v", fallback=9), 0)
