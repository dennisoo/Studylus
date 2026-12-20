# Rule-based review of main.py and the Python files of the learner next to it. Runs after run_tests.py
# in the same interpreter and uses its helpers.
# A rule only speaks when the test run proves it; otherwise the coach admits it does not know.
import ast
import builtins
import copy
import json
import sys
import types

MAX_VARIANTS = 40
MAX_REPAIR_LINES = 20_000
MAX_GROW_LINES = 200_000
LOOPS = (ast.For, ast.While)
SCOPES = (ast.FunctionDef, ast.AsyncFunctionDef, ast.Lambda, ast.ClassDef)


class _TooLong(BaseException):
    pass


def _finding(rule, mark, line, **extra):
    return {"rule": rule, "mark": mark, "line": line, **extra}


def _where(file):
    """The extra field of a finding in a file next to main.py. Findings in main.py have none."""
    return {} if file == "main.py" else {"file": file}


def _read(path):
    with open(path, "rb") as file:
        return file.read()


def _walk(node):
    """Like ast.walk() in source order, without entering nested functions and classes."""
    for child in ast.iter_child_nodes(node):
        yield child
        if not isinstance(child, SCOPES):
            yield from _walk(child)


def _load(code, filename="main.py"):
    module = types.ModuleType("main")
    module.__file__ = filename
    # Like a real import. @dataclass looks up the module of the class here.
    sys.modules["main"] = module
    exec(compile(code, filename, "exec"), module.__dict__)
    return module


def _all_pass(tree):
    if _find_constraint_violations(learner_trees(tree), _load_constraints()):
        return False
    lines = 0
    names = user_file_names()

    def limit(frame, event, _arg):
        nonlocal lines
        if frame.f_code.co_filename not in names:
            return None
        if event == "line":
            lines += 1
            if lines > MAX_REPAIR_LINES:
                raise _TooLong
        return limit

    sys.settrace(limit)
    try:
        code = compile(ast.fix_missing_locations(tree), "main.py", "exec")
        tests = load_tests()
        entries, error = collect_cases(load_user(code, tests), tests)
    except BaseException:
        return False
    finally:
        sys.settrace(None)
    return error is None and bool(entries) and all(entry["passed"] for entry in entries)


# --- Typical mistakes the author of the exercise has described -------------------------------


def _shape(tree):
    """The structure of the code, independent of variable names, comments and formatting."""
    tree = copy.deepcopy(tree)
    fixed = set(dir(builtins)) | {n.name for n in ast.walk(tree) if isinstance(n, SCOPES[:2])}
    names = {}
    for node in ast.walk(tree):
        field = {ast.Name: "id", ast.arg: "arg"}.get(type(node))
        if field and getattr(node, field) not in fixed:
            name = getattr(node, field)
            setattr(node, field, names.setdefault(name, f"${len(names)}"))
    return ast.dump(tree)


def _known_mistake(tree, mistakes):
    shape = _shape(tree)
    for index, mistake in enumerate(mistakes):
        known = ast.parse(mistake["code"])
        if "note" in mistake and _shape(known) == shape:
            # Same structure, so both trees can be walked side by side.
            for theirs, ours in zip(ast.walk(known), ast.walk(tree)):
                if getattr(theirs, "lineno", None) == mistake["note"]["line"]:
                    return _finding("known-mistake", "?", ours.lineno, mistake=index)
    return None


# --- Evidence from the failed test run ------------------------------------------------------


def _user_frame(err):
    names = user_file_names()
    frame, line = None, None
    tb = err.__traceback__
    while tb is not None:
        if tb.tb_frame.f_code.co_filename in names:
            frame, line = tb.tb_frame, tb.tb_lineno
        tb = tb.tb_next
    return frame, line


def _error_finding(err, trees, case=None):
    """trees: file name -> tree of main.py and the files of the learner next to it."""
    frame, line = _user_frame(err)
    if line is None or isinstance(err, SystemExit):
        return None
    file = frame.f_code.co_filename
    where = _where(file)
    if isinstance(err, RecursionError):
        counts = {}
        last_lines = {}
        names = user_file_names()
        tb = err.__traceback__
        while tb is not None:
            code = tb.tb_frame.f_code
            if code.co_filename in names and code.co_name != "<module>":
                key = code.co_filename, code.co_name
                counts[key] = counts.get(key, 0) + 1
                last_lines[key] = tb.tb_lineno
            tb = tb.tb_next
        key = max(counts, key=counts.get) if counts else (file, frame.f_code.co_name)
        err_line = last_lines.get(key, line)
        return _finding("missing-base-case", "??", err_line, detail=key[1], case=case, **_where(key[0]))
    if isinstance(err, IndexError) and file in trees:
        reads = [
            node
            for node in ast.walk(trees[file])
            if isinstance(node, ast.Subscript)
            and node.lineno <= line <= node.end_lineno
            and isinstance(node.value, ast.Name)
            and isinstance(node.ctx, ast.Load)
            and not isinstance(node.slice, ast.Slice)
        ]
        # Only if it is the single possible cause on this line.
        if len(reads) == 1:
            val = frame.f_locals.get(reads[0].value.id)
            if isinstance(val, list) and len(val) == 0:
                return _finding("item-of-empty-list", "?", line, case=case, **where)
    text = f"{type(err).__name__}: {err}" if str(err) else type(err).__name__
    return _finding("runtime-error", "?", line, detail=text, case=case, **where)


def _function(tree, name):
    for node in tree.body:
        if isinstance(node, ast.FunctionDef) and node.name == name:
            return node
    return None


def _never_returns(function, failed):
    nodes = list(_walk(function))
    if any(isinstance(n, (ast.Yield, ast.YieldFrom)) for n in nodes):
        return None
    if any(isinstance(n, ast.Return) and n.value is not None for n in nodes):
        return None
    if not any(
        "actual" in entry and entry["actual"] is None and entry["expected"] is not None
        for entry in failed
    ):
        return None
    body = function.body
    if ast.get_docstring(function) is not None:
        body = body[1:]
    if all(
        isinstance(n, ast.Pass) or isinstance(n, ast.Expr) and isinstance(n.value, ast.Constant)
        for n in body
    ):
        return _finding("empty-function", "?", function.lineno)
    prints = [
        n
        for n in nodes
        if isinstance(n, ast.Call)
        and isinstance(n.func, ast.Name)
        and n.func.id == "print"
        and n.args
    ]
    if prints:
        return _finding("print-instead-of-return", "?", prints[-1].lineno)
    return _finding("missing-return", "?", function.lineno)


def _never_prints(tree, failed):
    """A program without a single print(), while the tests expect it to show something."""
    if any(
        isinstance(n, ast.Call) and isinstance(n.func, ast.Name) and n.func.id == "print"
        for n in ast.walk(tree)
    ):
        return None
    if not any(
        "actual" in entry and str(entry["actual"]) == "" and str(entry["expected"]).strip()
        for entry in failed
    ):
        return None
    return _finding("no-print", "?", 1)


# --- Small repairs: a cause is proven if repairing exactly this spot makes every test pass ----

_FLIPPED = {ast.Gt: ast.GtE, ast.GtE: ast.Gt, ast.Lt: ast.LtE, ast.LtE: ast.Lt}


def _is_int(node, *values):
    return isinstance(node, ast.Constant) and type(node.value) is int and node.value in values


def _is_text(node):
    return isinstance(node, ast.JoinedStr) or isinstance(node, ast.Constant) and type(node.value) is str


def _is_call(node, name):
    return isinstance(node, ast.Call) and isinstance(node.func, ast.Name) and node.func.id == name


def _is_negative_int(node):
    if isinstance(node, ast.Constant) and type(node.value) is int and node.value < 0:
        return True
    return (
        isinstance(node, ast.UnaryOp)
        and isinstance(node.op, ast.USub)
        and isinstance(node.operand, ast.Constant)
        and type(node.operand.value) is int
        and node.operand.value > 0
    )


def _parents(tree):
    parent = {}
    for node in ast.walk(tree):
        for child in ast.iter_child_nodes(node):
            parent[child] = node
    return parent


def _is_wrapped_input(node, parent_map):
    parent = parent_map.get(node)
    return (
        isinstance(parent, ast.Call)
        and isinstance(parent.func, ast.Name)
        and parent.func.id in ("int", "float")
        and node in parent.args
    )


def _wrap_input_call(node, convert):
    typed = ast.Call(ast.Name("input", ast.Load()), node.args, node.keywords)
    node.func, node.args, node.keywords = ast.Name(convert, ast.Load()), [typed], []


def _blocks(tree):
    for node in ast.walk(tree):
        for field in ("body", "orelse", "finalbody"):
            block = getattr(node, field, None)
            if isinstance(block, list):
                yield block


def _repairs(tree):
    """Yield (rule, line, extra), each while the tree is changed at one spot."""
    parent_map = _parents(tree)
    bare_inputs = []

    for node in list(ast.walk(tree)):
        if isinstance(node, ast.Assign) and _is_int(node.value, 0, 1):
            node.value.value = 1 - node.value.value
            yield "wrong-start", node.lineno, {}
            node.value.value = 1 - node.value.value

        elif isinstance(node, ast.Compare):
            for index, op in enumerate(node.ops):
                if type(op) in _FLIPPED:
                    node.ops[index] = _FLIPPED[type(op)]()
                    yield "wrong-boundary", node.lineno, {}
                    node.ops[index] = op

        elif _is_call(node, "range") and 1 <= len(node.args) <= 3 and not node.keywords:
            args = node.args
            stop_index = 0 if len(args) == 1 else 1
            stop = args[stop_index]
            step = args[2] if len(args) == 3 else None
            minus_one = (
                isinstance(stop, ast.BinOp) and isinstance(stop.op, ast.Sub) and _is_int(stop.right, 1)
            )
            # Positions of a list run from 0 to len() - 1, other ranges end where the task says.
            of_list = _is_call(stop.left if minus_one else stop, "len")
            replace_stop = lambda value: [value if i == stop_index else a for i, a in enumerate(args)]
            if minus_one:
                node.args = replace_stop(stop.left)
                yield "range-skips-item" if of_list else "range-stop-excluded", node.lineno, {}
            elif not of_list and not _is_negative_int(step):
                node.args = replace_stop(ast.BinOp(stop, ast.Add(), ast.Constant(1)))
                yield "range-stop-excluded", node.lineno, {}
            if len(args) == 2 and _is_int(args[0], 1) and of_list:
                node.args = [ast.Constant(0), stop]
                yield "range-skips-item", node.lineno, {}
            node.args = args

        elif _is_call(node, "input") and not _is_wrapped_input(node, parent_map):
            bare_inputs.append(node)
            saved = node.func, node.args, node.keywords
            for convert in ("int", "float"):
                _wrap_input_call(node, convert)
                yield "input-not-converted", node.lineno, {"detail": f"{convert}()"}
                node.func, node.args, node.keywords = saved

        elif isinstance(node, ast.BinOp) and isinstance(node.op, ast.Add):
            for side, other in (("left", "right"), ("right", "left")):
                part = getattr(node, side)
                if _is_text(getattr(node, other)) and not _is_text(part):
                    setattr(node, side, ast.Call(ast.Name("str", ast.Load()), [part], []))
                    yield "str-plus-number", node.lineno, {}
                    setattr(node, side, part)

    if len(bare_inputs) >= 2:
        first_line = min(node.lineno for node in bare_inputs)
        saved_all = [(node, node.func, node.args, node.keywords) for node in bare_inputs]
        for convert in ("int", "float"):
            for node in bare_inputs:
                _wrap_input_call(node, convert)
            yield "input-not-converted", first_line, {"detail": f"{convert}()"}
            for node, func, args, keywords in saved_all:
                node.func, node.args, node.keywords = func, args, keywords

    for block in list(_blocks(tree)):
        for loop in [n for n in block if isinstance(n, LOOPS)]:
            for inner in list(_blocks(loop)):
                for index, node in enumerate(inner):
                    if isinstance(node, ast.Return):
                        inner[index] = ast.copy_location(ast.Pass(), node)
                        after = block.index(loop) + 1
                        block.insert(after, node)
                        yield "early-return", node.lineno, {}
                        del block[after]
                        inner[index] = node

    # A start value that is set again in every round of the loop.
    for block in list(_blocks(tree)):
        for loop in [n for n in block if isinstance(n, LOOPS)]:
            for index, node in enumerate(list(loop.body)):
                if (
                    isinstance(node, ast.Assign)
                    and len(node.targets) == 1
                    and isinstance(node.targets[0], ast.Name)
                    and isinstance(node.value, ast.Constant)
                    and len(loop.body) > 1
                ):
                    del loop.body[index]
                    before = block.index(loop)
                    block.insert(before, node)
                    yield "reset-in-loop", node.lineno, {}
                    del block[before]
                    loop.body.insert(index, node)


def _proven_repair(tree):
    tree = copy.deepcopy(tree)
    for count, (rule, line, extra) in enumerate(_repairs(tree)):
        if count == MAX_VARIANTS:
            break
        if _all_pass(copy.deepcopy(tree)):
            return _finding(rule, "?", line, **extra)
    return None


# --- Remarks about code that passes ---------------------------------------------------------


def _index_loop(loop):
    """`for i in range(len(items))` where i is only used to read items[i]."""
    match loop:
        case ast.For(
            target=ast.Name(id=index),
            iter=ast.Call(
                func=ast.Name(id="range"),
                args=[ast.Call(func=ast.Name(id="len"), args=[ast.Name(id=items)])],
            ),
        ):
            pass
        case _:
            return False
    nodes = [node for stmt in loop.body for node in ast.walk(stmt)]
    reads = [
        node
        for node in nodes
        if isinstance(node, ast.Subscript)
        and isinstance(node.ctx, ast.Load)
        and isinstance(node.value, ast.Name)
        and node.value.id == items
        and isinstance(node.slice, ast.Name)
        and node.slice.id == index
    ]
    uses = [node for node in nodes if isinstance(node, ast.Name) and node.id in (index, items)]
    return bool(reads) and len(uses) == 2 * len(reads)


class _TooManyLines(BaseException):
    pass


def _count_lines(module, filenames, grow, size):
    lines = 0

    def trace(frame, event, _arg):
        nonlocal lines
        if frame.f_code.co_filename not in filenames:
            return None
        lines += event == "line"
        if lines > MAX_GROW_LINES:
            raise _TooManyLines
        return trace

    sys.settrace(trace)
    try:
        grow(module, size)
    except _TooManyLines:
        return float("inf")
    except Exception:
        # The tests passed, only the longer input fails. That says nothing about the growth.
        return 0
    finally:
        sys.settrace(None)
    return lines


def _grows_faster():
    """Compare how the number of executed lines grows with the input, against the solution."""
    tests = _load(_read("tests.py"), "tests.py")
    if not hasattr(tests, "grow"):
        return False

    def growth(filename):
        # A new module each time: @cache would remember the answers of earlier runs.
        code = compile(_read(filename), filename, "exec")
        # The work in the Python files next to main.py counts too.
        names = {filename, *user_py_files()}
        small = _count_lines(load_user(code, tests), names, tests.grow, 16)
        # Already too many for the short input: faster growth than any solution.
        if small == float("inf"):
            return small
        return _count_lines(load_user(code, tests), names, tests.grow, 64) / max(small, 1)

    learner = growth("main.py")
    # The solution imports its own files, not those of the learner.
    with model_solution_files():
        return learner > 2 * growth("solution.py")


def _review_passed(tree, function, idioms, program):
    scope = tree if program else function
    nodes = list(_walk(scope)) if scope else []
    loops = [node for node in nodes if isinstance(node, LOOPS)]
    remarks = [_finding("index-loop", "?!", n.lineno) for n in loops if _index_loop(n)]
    if not program and _grows_faster():
        nested = [n for loop in loops for n in _walk(loop) if isinstance(n, LOOPS)]
        line = nested[0].lineno if nested else function.lineno if function else 1
        remarks.append(_finding("too-many-steps", "?!", line))
    if remarks:
        return remarks
    for node in nodes:
        if not loops and isinstance(node, ast.Call) and ast.unparse(node.func) in idioms:
            return [_finding("uses-library", "!!", node.lineno, detail=ast.unparse(node.func))]
    if function:
        params = {arg.arg for arg in function.args.args}
        for loop in loops:
            if isinstance(loop, ast.For) and isinstance(loop.iter, ast.Name) and loop.iter.id in params:
                return [_finding("direct-loop", "!", loop.lineno)]
    return []


def coach():
    config = json.loads(_read("coach.json"))
    source = _read("main.py")
    try:
        code = compile(source, "main.py", "exec")
        tree = ast.parse(source)
    except SyntaxError as err:
        return [_finding("syntax-error", "?", err.lineno or 1, detail=err.msg)]
    trees = {"main.py": tree}
    for name, extra in user_py_files().items():
        try:
            trees[name] = ast.parse(extra)
        except SyntaxError as err:
            return [_finding("syntax-error", "?", err.lineno or 1, detail=err.msg, file=name)]
    tests = load_tests()
    program = is_program(tests)
    try:
        user = load_user(code, tests)
    except BaseException as err:
        found = _error_finding(err, trees)
        return [found] if found else []

    function = None
    if not program:
        solution = ast.parse(_read("solution.py"))
        name = next(n.name for n in solution.body if isinstance(n, ast.FunctionDef))
        if not hasattr(user, name):
            return [_finding("function-missing", "?", 1, detail=name)]
        function = _function(tree, name)

    violations = _find_constraint_violations(learner_trees(tree), _load_constraints(), skip_empty_recursion=True)
    if violations:
        return [
            _finding(rule, "?", line, detail=detail, **({"file": file} if file else {}))
            for rule, line, detail, file in violations
        ]

    entries, error = collect_cases(user, tests)
    failed = [entry for entry in entries if not entry["passed"]]
    if not failed and error is None:
        return _review_passed(tree, function, config["idioms"], program)

    known = _known_mistake(tree, config["mistakes"])
    if known:
        return [known]
    if function and (found := _never_returns(function, failed)):
        return [found]
    if program and (found := _never_prints(tree, failed)):
        return [found]

    errors = {}
    for entry in failed:
        if "error" in entry and (found := _error_finding(entry["error"], trees, entry["name"])):
            errors.setdefault((found.get("file"), found["line"]), found)
    # An error that names its cause comes first. A plain error is often only the place where an
    # earlier mistake shows, such as text from input() that was never turned into a number.
    if any(found["rule"] != "runtime-error" for found in errors.values()):
        return list(errors.values())

    found = _proven_repair(tree)
    return [found] if found else list(errors.values())
