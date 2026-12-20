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
    correct = result(correct_shipping_cost)
    if correct != "passed":
        case(f"your tests with the correct {name}", lambda: ": ".join([correct, *reasons[:1]]), "passed")
        return
    for bug, version in bugs.items():
        case(f"your tests when {name} {bug}", lambda: result(version), "failed")


def correct_shipping_cost(total):
    return 0 if total >= 50 else 5


BUGS = {
    "is free only above 50": lambda total: 0 if total > 50 else 5,
    "is free from 49 on": lambda total: 0 if total >= 49 else 5,
    "always costs 5": lambda total: 5,
    "costs 4 instead of 5": lambda total: 0 if total >= 50 else 4,
    "is always free": lambda total: 0,
}


def run(mod, case):
    case("test_shipping_cost()", lambda: mod.test_shipping_cost(), None)
    check(mod, "shipping_cost", BUGS, case)
