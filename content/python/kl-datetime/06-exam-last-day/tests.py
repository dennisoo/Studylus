def run(mod, case):
    case("last_day(2026, 4)", lambda: mod.last_day(2026, 4), "2026-04-30")
    case("last_day(2024, 2)", lambda: mod.last_day(2024, 2), "2024-02-29")
    case("last_day(2026, 2)", lambda: mod.last_day(2026, 2), "2026-02-28")
    case("last_day(2026, 12)", lambda: mod.last_day(2026, 12), "2026-12-31")
    case("last_day(2026, 1)", lambda: mod.last_day(2026, 1), "2026-01-31")
    case("last_day(2100, 2)", lambda: mod.last_day(2100, 2), "2100-02-28")
