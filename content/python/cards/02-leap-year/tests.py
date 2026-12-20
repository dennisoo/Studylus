def run(mod, case):
    case("is_leap_year(2000)", lambda: mod.is_leap_year(2000), True)
    case("is_leap_year(1900)", lambda: mod.is_leap_year(1900), False)
    case("is_leap_year(2024)", lambda: mod.is_leap_year(2024), True)
    case("is_leap_year(2023)", lambda: mod.is_leap_year(2023), False)
