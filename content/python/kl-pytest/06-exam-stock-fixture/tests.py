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
    correct = result(correct_sell)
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


def correct_sell(stock, item):
    if item not in stock:
        raise KeyError(item)
    stock[item] -= 1
    if stock[item] == 0:
        del stock[item]


def keeps_zero(stock, item):
    if item not in stock:
        raise KeyError(item)
    stock[item] -= 1


def removes_all(stock, item):
    del stock[item]


def ignores_unknown(stock, item):
    if item in stock:
        correct_sell(stock, item)


def changes_nothing(stock, item):
    if item not in stock:
        raise KeyError(item)


BUGS = {
    "keeps sold out items with 0": keeps_zero,
    "removes all pieces at once": removes_all,
    "ignores unknown items": ignores_unknown,
    "changes nothing": changes_nothing,
}


def run(mod, case):
    case("test_sell_one({'pen': 3, 'book': 1})", lambda: call(mod.test_sell_one, {"pen": 3, "book": 1}), None)
    case("test_sell_last({'pen': 3, 'book': 1})", lambda: call(mod.test_sell_last, {"pen": 3, "book": 1}), None)
    case("test_sell_unknown({'pen': 3, 'book': 1})", lambda: call(mod.test_sell_unknown, {"pen": 3, "book": 1}), None)
    check(mod, "sell", BUGS, case)
