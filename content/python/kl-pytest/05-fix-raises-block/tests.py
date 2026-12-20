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
    correct = result(correct_withdraw)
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


def correct_withdraw(balance, amount):
    if amount > balance:
        raise ValueError("not enough money")
    return balance - amount


def adds(balance, amount):
    if amount > balance:
        raise ValueError("not enough money")
    return balance + amount


def refuses_everything(balance, amount):
    if amount >= balance:
        raise ValueError("not enough money")
    return balance - amount


BUGS = {
    "adds the amount": adds,
    "refuses to take out everything": refuses_everything,
    "never raises an error": lambda balance, amount: balance - amount,
}


def run(mod, case):
    case("test_withdraw()", lambda: call(mod.test_withdraw), None)
    check(mod, "withdraw", BUGS, case)
