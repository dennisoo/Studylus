def run(mod, case):
    case("days_late('2026-02-26', '2026-03-02')", lambda: mod.days_late('2026-02-26', '2026-03-02'), 4)
    case("days_late('2026-03-10', '2026-03-01')", lambda: mod.days_late('2026-03-10', '2026-03-01'), 0)
    case("days_late('2026-03-10', '2026-03-10')", lambda: mod.days_late('2026-03-10', '2026-03-10'), 0)
    case("days_late('2024-02-28', '2024-03-01')", lambda: mod.days_late('2024-02-28', '2024-03-01'), 2)
    case("days_late('2025-12-31', '2026-01-01')", lambda: mod.days_late('2025-12-31', '2026-01-01'), 1)
    case("days_late('2025-03-01', '2026-03-01')", lambda: mod.days_late('2025-03-01', '2026-03-01'), 365)
