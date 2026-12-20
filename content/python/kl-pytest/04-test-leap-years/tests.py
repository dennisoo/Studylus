import sys

import pytest


def check(mod, name, bugs, case):
    """Run pytest on main.py with the correct function and with one version per bug."""
    original = getattr(mod, name)
    reasons = []

    class Reasons:
        def pytest_runtest_logreport(self, report):
            if report.failed:
                lines = [line.strip() for line in report.longreprtext.splitlines() if line.strip()]
                marked = [line[1:].strip() for line in lines if line.startswith("E ")]
                reasons.append((marked or lines)[0])

        pytest_collectreport = pytest_runtest_logreport

    def result(version):
        setattr(mod, name, version)
        # pytest imports main.py by name and gets the module that is already loaded.
        sys.modules["main"] = mod
        try:
            # no:unraisableexception skips its five gc.collect() calls per run, which are slow in Pyodide.
            code = pytest.main(
                ["-q", "-p", "no:cacheprovider", "-p", "no:unraisableexception", "main.py"], plugins=[Reasons()]
            )
        finally:
            setattr(mod, name, original)
        return {0: "passed", 1: "failed", 5: "no tests found"}.get(code, "pytest could not run")

    # Tests that always fail would find every bug, so there is nothing more to learn from them.
    correct = result(correct_is_leap)
    if correct != "passed":
        case(f"your tests with the correct {name}", lambda: ": ".join([correct, *reasons[:1]]), "passed")
        return
    for bug, version in bugs.items():
        case(f"your tests when {name} {bug}", lambda: result(version), "failed")


def correct_is_leap(year):
    return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)


BUGS = {
    "only looks at the 4": lambda year: year % 4 == 0,
    "forgets the 400": lambda year: year % 4 == 0 and year % 100 != 0,
    "only looks at the 400": lambda year: year % 400 == 0,
    "forgets the 4": lambda year: year % 100 != 0 or year % 400 == 0,
}


def run(mod, case):
    case("test_is_leap(2024, True)", lambda: mod.test_is_leap(2024, True), None)
    case("test_is_leap(1900, False)", lambda: mod.test_is_leap(1900, False), None)
    case("test_is_leap is parametrized", lambda: "parametrize" in [mark.name for mark in getattr(mod.test_is_leap, "pytestmark", [])], True)
    check(mod, "is_leap", BUGS, case)
