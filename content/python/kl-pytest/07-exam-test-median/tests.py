import inspect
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
    correct = result(correct_median)
    if correct != "passed":
        case(f"your tests with the correct {name}", lambda: ": ".join([correct, *reasons[:1]]), "passed")
        return
    for bug, version in bugs.items():
        case(f"your tests when {name} {bug}", lambda: result(version), "failed")


def call(test, *args):
    """pytest.raises reports a missing error with a BaseException, which would end the whole run."""
    try:
        return test(*args)
    except pytest.fail.Exception as err:
        raise AssertionError(str(err)).with_traceback(err.__traceback__) from None


def correct_median(values):
    if not values:
        raise ValueError("no values")
    ordered = sorted(values)
    middle = len(ordered) // 2
    if len(ordered) % 2 == 1:
        return ordered[middle]
    return (ordered[middle - 1] + ordered[middle]) / 2


def without_sorting(values):
    if not values:
        raise ValueError("no values")
    middle = len(values) // 2
    if len(values) % 2 == 1:
        return values[middle]
    return (values[middle - 1] + values[middle]) / 2


def upper_middle(values):
    if not values:
        raise ValueError("no values")
    return sorted(values)[len(values) // 2]


def sorts_in_place(values):
    result = correct_median(values)
    values.sort()
    return result


BUGS = {
    "forgets to sort": without_sorting,
    "takes the upper middle value": upper_middle,
    "returns 0 for an empty list": lambda values: correct_median(values) if values else 0,
    "sorts the list of the caller": sorts_in_place,
}


def run(mod, case):
    test = getattr(mod, "test_median", None)
    # Only pytest can fill in the parameters of a parametrized test or of a fixture.
    if test is None or not inspect.signature(test).parameters:
        case("test_median()", lambda: call(mod.test_median), None)
    check(mod, "median", BUGS, case)
