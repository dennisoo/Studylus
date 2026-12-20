def run(mod, case):
    case("duration_minutes('2026-05-01T20:00:00', '2026-05-01T21:30:00')", lambda: mod.duration_minutes('2026-05-01T20:00:00', '2026-05-01T21:30:00'), 90)
    case("duration_minutes('2026-05-01T20:00:00', '2026-05-03T21:30:00')", lambda: mod.duration_minutes('2026-05-01T20:00:00', '2026-05-03T21:30:00'), 2970)
    case("duration_minutes('2026-05-01T20:00:00', '2026-05-02T20:00:00')", lambda: mod.duration_minutes('2026-05-01T20:00:00', '2026-05-02T20:00:00'), 1440)
    case("duration_minutes('2026-05-01T23:59:30', '2026-05-02T00:01:29')", lambda: mod.duration_minutes('2026-05-01T23:59:30', '2026-05-02T00:01:29'), 1)
    case("duration_minutes('2026-05-01T20:00:00', '2026-05-01T20:00:00')", lambda: mod.duration_minutes('2026-05-01T20:00:00', '2026-05-01T20:00:00'), 0)
    case("type of the result", lambda: type(mod.duration_minutes("2026-05-01T20:00:00", "2026-05-01T21:30:00")).__name__, "int")
