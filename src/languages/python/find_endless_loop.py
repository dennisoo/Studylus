# Runs after a timeout: repeats the tests with a line trace and reports the loop that never ends.
# report() comes from the worker. It is called in the middle of the run, because the code itself
# might catch every exception we could raise to get out.
import ast
import json
import sys

MAX_LINES = 100_000


def find_endless_loop(report):
    with open("main.py", "rb") as file:
        sources = {"main.py": file.read(), **user_py_files()}
    # The loops of main.py and of the files of the learner next to it, by file name.
    loops_of = {}
    for name, source in sources.items():
        try:
            tree = ast.parse(source)
        except (SyntaxError, ValueError):
            continue
        loops_of[name] = [n for n in ast.walk(tree) if isinstance(n, (ast.For, ast.While))]
    count = 0
    # Lines seen in the second half, for every frame that is still running.
    seen = {}

    def finish(frame):
        sys.settrace(None)
        stack = []
        while frame is not None:
            stack.append(frame)
            frame = frame.f_back
        for frame in reversed(stack):
            lines = seen.get(frame)
            file = frame.f_code.co_filename
            around = [
                n
                for n in loops_of.get(file, [])
                if lines and all(n.lineno <= x <= n.end_lineno for x in lines)
            ]
            if around:
                loop = max(around, key=lambda n: n.lineno)
                finding = {"rule": "endless-loop", "mark": "??", "line": loop.lineno}
                if file != "main.py":
                    finding["file"] = file
                report(json.dumps([finding]))
                break
        else:
            report("[]")
        raise SystemExit

    def trace(frame, event, _arg):
        nonlocal count
        if frame.f_code.co_filename not in loops_of:
            return None
        if event == "line":
            count += 1
            if count > MAX_LINES // 2:
                seen.setdefault(frame, set()).add(frame.f_lineno)
            if count >= MAX_LINES:
                finish(frame)
        elif event == "return":
            seen.pop(frame, None)
        return trace

    sys.settrace(trace)
    try:
        run_tests()
    finally:
        sys.settrace(None)
    report("[]")
