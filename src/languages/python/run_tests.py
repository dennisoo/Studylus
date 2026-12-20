import ast
import builtins
import io
import json
import os
import sys
import types

# Two forms of exercises:
# - function: tests.py has run(mod, case) and calls the functions of the loaded main.py.
# - program:  tests.py has run_program(program, case). program(*lines) runs main.py from the top,
#             types the lines into input() and returns everything the program printed.


class Output(str):
    """What a program printed during a test run."""


def same_output(actual, expected):
    """Equal apart from spaces at the end of lines and empty lines at the end."""

    def lines(text):
        return [line.rstrip() for line in text.rstrip().splitlines()]

    return lines(actual) == lines(expected)


def load_tests():
    with open("tests.py", "rb") as file:
        test_source = file.read()
    test_module = types.ModuleType("tests")
    test_module.__file__ = "tests.py"
    exec(compile(test_source, "tests.py", "exec"), test_module.__dict__)
    return test_module


def is_program(tests):
    return hasattr(tests, "run_program")


def run_program(code, inputs):
    """Run compiled code like `python main.py`, typing one line for each input() call."""
    out = io.StringIO()
    pending = list(inputs)

    def typed_input(_prompt=""):
        if not pending:
            raise EOFError("the program asks for more input than this test types")
        return pending.pop(0)

    main = types.ModuleType("__main__")
    main.__file__ = "main.py"
    saved = sys.stdout, builtins.input, sys.modules["__main__"]
    sys.stdout, builtins.input, sys.modules["__main__"] = out, typed_input, main
    # Every run of the program imports its modules anew, like a new `python main.py`.
    forget_extra_modules()
    try:
        exec(code, main.__dict__)
    except SystemExit:
        pass
    finally:
        sys.stdout, builtins.input, sys.modules["__main__"] = saved
    return Output(out.getvalue())


def load_user(code, tests):
    """What the tests work with: the loaded module, or for programs the code itself."""
    if is_program(tests):
        return code
    module = types.ModuleType("main")
    module.__file__ = "main.py"
    # Like a real import. @dataclass looks up the module of the class here.
    sys.modules["main"] = module
    forget_extra_modules()
    exec(code, module.__dict__)
    return module


def _find_user_line(tb):
    """(file, line) of the innermost code of the learner in a traceback, in main.py or a file next to it."""
    names = user_file_names()
    found = None
    while tb is not None:
        if tb.tb_frame.f_code.co_filename in names:
            found = tb.tb_frame.f_code.co_filename, tb.tb_lineno
        tb = tb.tb_next
    return found


def _format_error(err, user):
    if isinstance(err, AttributeError) and user is not None and getattr(err, "obj", None) is user:
        name = getattr(err, "name", None)
        if name:
            return f"Function '{name}' not found"
    found = _find_user_line(err.__traceback__)
    base = f"{type(err).__name__}: {err}" if str(err) else type(err).__name__
    # A syntax error in a module is raised while importing it: the traceback only has the import line.
    if isinstance(err, SyntaxError) and err.filename in user_file_names() and err.lineno:
        found = err.filename, err.lineno
        base = f"SyntaxError: {err.msg}"
    if found is None:
        return base
    file, line = found
    return f"{base} (line {line})" if file == "main.py" else f"{base} ({file} line {line})"


def _same_bools(actual, expected):
    """For equal values: True is not 1, also inside of containers. NumPy's bool counts as a bool."""
    if isinstance(actual, (list, tuple)) and isinstance(expected, (list, tuple)):
        return all(map(_same_bools, actual, expected))
    containers = (dict, set, frozenset)
    if isinstance(actual, containers) and isinstance(expected, containers):
        # Looking up True also finds the key 1, so the stored keys are compared.
        stored = {key: key for key in actual}
        if not all(_same_bools(stored[key], key) for key in expected):
            return False
        return not isinstance(expected, dict) or all(_same_bools(actual[key], expected[key]) for key in expected)
    names = ("bool", "bool_")
    return (type(actual).__name__ in names) == (type(expected).__name__ in names)


def _values_equal(actual, expected):
    np = sys.modules.get("numpy")
    if np is not None:
        if isinstance(actual, np.generic) and getattr(actual, "ndim", None) == 0:
            actual = actual.item()
        if isinstance(expected, np.generic) and getattr(expected, "ndim", None) == 0:
            expected = expected.item()
        if isinstance(actual, np.ndarray) or isinstance(expected, np.ndarray):
            if not (isinstance(actual, np.ndarray) and isinstance(expected, np.ndarray)):
                return False
            if actual.shape != expected.shape:
                return False
            if np.issubdtype(actual.dtype, np.floating) or np.issubdtype(expected.dtype, np.floating):
                return bool(np.allclose(actual, expected, equal_nan=True))
            return bool(np.array_equal(actual, expected))

    pd = sys.modules.get("pandas")
    if pd is not None:
        if isinstance(actual, (pd.Series, pd.DataFrame)) or isinstance(expected, (pd.Series, pd.DataFrame)):
            return type(actual) is type(expected) and bool(actual.equals(expected))

    eq = actual == expected
    return isinstance(eq, bool) and eq and _same_bools(actual, expected)


def collect_cases(user, tests=None):
    """Run tests.py against main.py: (entries, error that ended the run early)."""
    if tests is None:
        tests = load_tests()
    entries = []

    def case(name, fn, expected):
        entry = {"name": name, "passed": False, "expected": expected}
        try:
            actual = fn()
        except (Exception, SystemExit) as err:
            entry["error"] = err
        else:
            entry["actual"] = actual
            if isinstance(actual, Output):
                entry["passed"] = isinstance(expected, str) and same_output(actual, expected)
            else:
                entry["passed"] = _values_equal(actual, expected)
        entries.append(entry)

    try:
        if is_program(tests):
            tests.run_program(lambda *inputs: run_program(user, inputs), case)
        else:
            tests.run(user, case)
    except BaseException as err:
        return entries, err
    return entries, None


def _describe(err, user):
    if isinstance(err, SystemExit):
        return "Program exited early with sys.exit"
    return _format_error(err, user)


def _load_constraints():
    if not os.path.exists("constraints.json"):
        return {}
    with open("constraints.json", "rb") as file:
        data = json.loads(file.read())
    return data if isinstance(data, dict) else {}


def _is_minus_one(node):
    if isinstance(node, ast.Constant) and type(node.value) is int and node.value == -1:
        return True
    return (
        isinstance(node, ast.UnaryOp)
        and isinstance(node.op, ast.USub)
        and isinstance(node.operand, ast.Constant)
        and type(node.operand.value) is int
        and node.operand.value == 1
    )


def _named_functions(tree):
    """(name, node) of every def and every name = lambda."""
    for node in ast.walk(tree):
        if isinstance(node, ast.FunctionDef):
            yield node.name, node
        elif isinstance(node, ast.Assign) and isinstance(node.value, ast.Lambda):
            for target in node.targets:
                if isinstance(target, ast.Name):
                    yield target.id, node.value


def _called_names(node):
    return {
        child.func.id
        for child in ast.walk(node)
        if isinstance(child, ast.Call) and isinstance(child.func, ast.Name)
    }


def _is_empty_body(fn):
    if isinstance(fn, ast.Lambda):
        return False
    body = fn.body
    if ast.get_docstring(fn) is not None:
        body = body[1:]
    return all(
        isinstance(stmt, ast.Pass)
        or (isinstance(stmt, ast.Expr) and isinstance(stmt.value, ast.Constant))
        for stmt in body
    )


def _has_recursion(tree, name, fn):
    """Whether fn, a function inside it or a helper it calls gets back to itself."""
    calls = {}
    for other, node in _named_functions(tree):
        calls.setdefault(other, set()).update(_called_names(node))

    def reached(names):
        found, pending = set(), list(names)
        while pending:
            current = pending.pop()
            if current in calls and current not in found:
                found.add(current)
                pending.extend(calls[current])
        return found

    used = reached({name, *(inner for inner, _ in _named_functions(fn))})
    return any(other in reached(calls[other]) for other in used)


def _imported_modules(node):
    if isinstance(node, ast.Import):
        return [alias.name for alias in node.names]
    if isinstance(node, ast.ImportFrom) and node.module:
        # from sklearn import metrics also loads sklearn.metrics.
        return [node.module, *(f"{node.module}.{alias.name}" for alias in node.names)]
    return []


def learner_trees(main_tree):
    """[(file, tree)] of main.py (file None) and the Python files of the learner next to it."""
    trees = [(None, main_tree)]
    for name, source in user_py_files().items():
        try:
            trees.append((name, ast.parse(source)))
        except (SyntaxError, ValueError):
            # Loading the module reports it.
            pass
    return trees


def _find_constraint_violations(trees, constraints, skip_empty_recursion=False):
    """(rule, line, detail, file) for each violation, with trees from learner_trees()."""
    if not constraints:
        return []
    forbidden_calls = set(constraints.get("forbiddenCalls") or [])
    forbidden_methods = set(constraints.get("forbiddenMethods") or [])
    forbidden_imports = constraints.get("forbiddenImports") or []
    forbid_reverse_slice = bool(constraints.get("forbidReverseSlice"))
    require_recursion = constraints.get("requireRecursion")

    shortcut_hits = []
    for file, tree in trees:
        hits = []
        for node in ast.walk(tree):
            if isinstance(node, ast.Call):
                if isinstance(node.func, ast.Name) and node.func.id in forbidden_calls:
                    hits.append(("forbidden-shortcut", node.lineno, f"{node.func.id}()"))
                elif isinstance(node.func, ast.Attribute) and node.func.attr in forbidden_methods:
                    hits.append(("forbidden-shortcut", node.lineno, f".{node.func.attr}()"))
            elif (
                forbid_reverse_slice
                and isinstance(node, ast.Slice)
                and node.step is not None
                and _is_minus_one(node.step)
            ):
                hits.append(("forbidden-shortcut", node.lineno, "[::-1]"))
            else:
                modules = _imported_modules(node)
                for name in forbidden_imports:
                    if any(module == name or module.startswith(f"{name}.") for module in modules):
                        hits.append(("forbidden-shortcut", node.lineno, name))
        hits.sort(key=lambda item: (item[1], item[2]))
        shortcut_hits += [(*hit, file) for hit in hits]
    if shortcut_hits:
        return shortcut_hits

    if require_recursion:
        for file, tree in trees:
            # ast.walk goes level by level, so a function at the top level comes first.
            target_fn = next((fn for name, fn in _named_functions(tree) if name == require_recursion), None)
            if target_fn is None:
                continue
            # A helper in another file of the learner may close the loop, so the call graph spans all files.
            # shortcut: only calls by plain name count (`from helpers import walk`), not `helpers.walk()`.
            everything = ast.Module(body=[stmt for _, other in trees for stmt in other.body], type_ignores=[])
            if not _has_recursion(everything, require_recursion, target_fn):
                if not (skip_empty_recursion and _is_empty_body(target_fn)):
                    return [("recursion-required", target_fn.lineno, require_recursion, file)]
            break
    return []


def run_tests():
    with open("main.py", "rb") as file:
        source = file.read()
    tests = load_tests()
    program = is_program(tests)
    constraints = _load_constraints()

    try:
        compiled = compile(source, "main.py", "exec")
        tree = ast.parse(source)
    except SyntaxError as err:
        line = f" (line {err.lineno})" if err.lineno is not None else ""
        msg = err.msg or "Invalid syntax"
        return json.dumps({"passed": False, "cases": [], "error": f"SyntaxError: {msg}{line}"})

    try:
        user = load_user(compiled, tests)
    except BaseException as err:
        return json.dumps({"passed": False, "cases": [], "error": _describe(err, None)})

    entries, error = collect_cases(user, tests)
    cases = []
    for entry in entries:
        case = {"name": entry["name"], "passed": entry["passed"]}
        expected = entry["expected"]
        if program:
            # Output is shown as text, the way it appears on the screen.
            case["output"] = True
            case["expected"] = expected if isinstance(expected, str) else repr(expected)
        else:
            case["expected"] = repr(expected)
        if "error" in entry:
            case["error"] = _describe(entry["error"], user)
        elif program and isinstance(entry["actual"], Output):
            case["actual"] = str(entry["actual"])
        else:
            case["actual"] = repr(entry["actual"])
        cases.append(case)

    for rule, line, detail, file in _find_constraint_violations(learner_trees(tree), constraints):
        where = f" of {file}" if file else ""
        if rule == "forbidden-shortcut":
            cases.append(
                {
                    "name": f"Constraint: without {detail}",
                    "passed": False,
                    "output": True,
                    "expected": f"Solve without {detail}",
                    "actual": f"Used {detail} on line {line}{where}",
                }
            )
        else:
            cases.append(
                {
                    "name": f"Constraint: recursive {detail}",
                    "passed": False,
                    "output": True,
                    "expected": f"Call {detail} recursively",
                    "actual": f"No recursive call inside {detail}{where}",
                }
            )

    if error is not None:
        return json.dumps({"passed": False, "cases": cases, "error": _describe(error, user)})
    passed = bool(cases) and all(entry["passed"] for entry in cases)
    return json.dumps({"passed": passed, "cases": cases})
