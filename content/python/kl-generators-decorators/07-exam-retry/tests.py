def attempts(mod, times, errors):
    """Calls a function that raises the given errors first and then returns "done"."""
    calls = []

    def flaky(*args, **kwargs):
        calls.append((args, kwargs))
        if len(calls) <= len(errors):
            raise errors[len(calls) - 1]
        return "done"

    try:
        result = mod.retry(times)(flaky)("a", b=2)
    except (ValueError, KeyError) as error:
        result = repr(error)
    same = all(call == (("a",), {"b": 2}) for call in calls)
    return result, len(calls) if same else "called with other arguments"


def run(mod, case):
    case("retry(3)(len)('abc')", lambda: mod.retry(3)(len)("abc"), 3)
    case("retry(3)(len).__name__", lambda: mod.retry(3)(len).__name__, "len")
    case("retry(1)(dict)(a=1)", lambda: mod.retry(1)(dict)(a=1), {"a": 1})
    case("3 tries, fails twice: (result, calls)", lambda: attempts(mod, 3, [ValueError("1"), ValueError("2")]), ("done", 3))
    case("3 tries, fails once: (result, calls)", lambda: attempts(mod, 3, [ValueError("1")]), ("done", 2))
    case("3 tries, fails 3 times: (error, calls)", lambda: attempts(mod, 3, [ValueError("1"), ValueError("2"), ValueError("3")]), ("ValueError('3')", 3))
    case("1 try, fails once: (error, calls)", lambda: attempts(mod, 1, [ValueError("1")]), ("ValueError('1')", 1))
    case("3 tries, KeyError: (error, calls)", lambda: attempts(mod, 3, [KeyError("k")]), ("KeyError('k')", 1))
