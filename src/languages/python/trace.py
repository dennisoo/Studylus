# Records main.py and the Python files of the learner next to it step by step: current line, variables, calls and output.
# report() comes from the worker. It may be called in the middle of the run, see find_endless_loop.py.
import builtins
import inspect
import io
import json
import sys
import types

MAX_STEPS = 1_000
MAX_VALUES = 150_000
MAX_ITEMS = 30
MAX_OBJECTS = 60
MAX_TEXT = 200
MAX_OUTPUT = 10_000
SCALARS = (type(None), bool, float, complex, range, type(...))


class _Output(io.TextIOBase):
    def __init__(self):
        self.text = ""

    def write(self, text):
        self.text = (self.text + text)[:MAX_OUTPUT]
        return len(text)


class _Recorder:
    def __init__(self, output):
        self.output = output
        self.steps = []
        self.values = 0
        self.unwinding = set()
        # Keeps the objects alive, so that an id is never used twice.
        self.known = {}

    def _value(self, value, queue):
        self.values += 1
        kind = type(value)
        if kind in SCALARS:
            return {"text": repr(value)}
        if kind is int:
            bits = value.bit_length()
            return {"text": repr(value) if bits < 600 else f"int with {bits} bits"}
        if kind in (str, bytes):
            short = repr(value[:MAX_TEXT])
            return {"text": short if len(value) <= MAX_TEXT else f"{short} …"}
        if isinstance(value, type):
            return {"text": f"class {type.__getattribute__(value, '__name__')}"}
        if isinstance(value, (types.FunctionType, types.BuiltinFunctionType)):
            return {"text": f"function {value.__name__}"}
        if isinstance(value, types.ModuleType):
            return {"text": "module"}
        if isinstance(value, types.GeneratorType):
            # As an object it would look empty, although it still has values to hand over.
            return {"text": f"generator {value.__name__}"}
        np = sys.modules.get("numpy")
        if np is not None and isinstance(value, np.generic) and getattr(value, "ndim", None) == 0:
            text = repr(value.item())
            return {"text": text if len(text) <= MAX_TEXT else f"{text[:MAX_TEXT]} …"}
        for mod_name, type_names in (
            ("datetime", ("date", "datetime", "time", "timedelta")),
            ("pathlib", ("PurePath", "PurePosixPath", "PureWindowsPath", "Path", "PosixPath", "WindowsPath")),
            ("decimal", ("Decimal",)),
            ("fractions", ("Fraction",)),
            ("re", ("Pattern", "Match")),
        ):
            mod = sys.modules.get(mod_name)
            if mod is not None:
                types_tuple = tuple(getattr(mod, name) for name in type_names if hasattr(mod, name))
                if types_tuple and isinstance(value, types_tuple):
                    text = repr(value)
                    return {"text": text if len(text) <= MAX_TEXT else f"{text[:MAX_TEXT]} …"}
        if kind.__module__.partition(".")[0] in ("matplotlib", "_pytest"):
            # These are made of many inner objects, none of which helps in the step view.
            return {"text": kind.__name__}
        number = self.known.setdefault(id(value), (len(self.known) + 1, value))[0]
        queue.append((number, value))
        return {"ref": number}

    def _object(self, number, value, queue):
        # The base class methods are called directly: code of the user must not run in here.
        entry = {"id": number, "type": type(value).__name__}
        collections_mod = sys.modules.get("collections")
        deque_cls = getattr(collections_mod, "deque", None) if collections_mod is not None else None
        np = sys.modules.get("numpy")
        pd = sys.modules.get("pandas")
        if isinstance(value, dict):
            size = dict.__len__(value)
            pairs = []
            for pair, _ in zip(dict.items(value), range(MAX_ITEMS)):
                pairs.append([self._value(part, queue) for part in pair])
            entry["pairs"] = pairs
        elif base := next((t for t in (list, tuple, set, frozenset) if isinstance(value, t)), None):
            size = base.__len__(value)
            entry["items"] = [
                self._value(item, queue) for item, _ in zip(base.__iter__(value), range(MAX_ITEMS))
            ]
            entry["ordered"] = base in (list, tuple)
        elif deque_cls is not None and isinstance(value, deque_cls):
            size = deque_cls.__len__(value)
            entry["items"] = [
                self._value(item, queue) for item, _ in zip(deque_cls.__iter__(value), range(MAX_ITEMS))
            ]
            entry["ordered"] = True
        elif np is not None and isinstance(value, np.ndarray):
            entry["type"] = f"ndarray {value.shape}"
            if value.ndim == 0:
                size = 1
                entry["items"] = [self._value(value.item(), queue)]
                entry["ordered"] = True
            elif value.ndim == 1:
                size = int(value.shape[0])
                entry["items"] = [self._value(item, queue) for item in value[:MAX_ITEMS].tolist()]
                entry["ordered"] = True
            else:
                size = int(value.shape[0])
                entry["items"] = [
                    {
                        "text": row_text if len(row_text) <= MAX_TEXT else f"{row_text[:MAX_TEXT]} …"
                    }
                    for row_text in (repr(row) for row in value[:MAX_ITEMS].tolist())
                ]
                entry["ordered"] = True
        elif pd is not None and isinstance(value, pd.Series):
            entry["type"] = f"Series ({len(value)})"
            size = len(value)
            entry["pairs"] = [
                [self._value(k, queue), self._value(v, queue)]
                for k, v in zip(value.index[:MAX_ITEMS].tolist(), value.iloc[:MAX_ITEMS].tolist())
            ]
        elif pd is not None and isinstance(value, pd.DataFrame):
            entry["type"] = f"DataFrame {value.shape}"
            cols = list(value.columns)
            size = len(cols)
            pairs = []
            for col in cols[:MAX_ITEMS]:
                preview = repr(value[col].iloc[:6].tolist())
                if len(value) > 6:
                    preview = f"{preview[:-1]}, …]"
                pairs.append(
                    [
                        self._value(col, queue),
                        {"text": preview if len(preview) <= MAX_TEXT else f"{preview[:MAX_TEXT]} …"},
                    ]
                )
            entry["pairs"] = pairs
        else:
            try:
                attributes = object.__getattribute__(value, "__dict__")
            except AttributeError:
                attributes = {}
            sklearn = sys.modules.get("sklearn.base")
            if sklearn is not None and isinstance(value, sklearn.BaseEstimator):
                # What the user set is part of the name. Learned values end with an underscore.
                entry["type"] = " ".join(repr(value).split())[:MAX_TEXT]
                attributes = {
                    name: item
                    for name, item in attributes.items()
                    if name.endswith("_") and not name.startswith("_")
                }
            size = len(attributes)
            entry["attributes"] = [
                [str(name), self._value(item, queue)]
                for (name, item), _ in zip(attributes.items(), range(MAX_ITEMS))
            ]
        if size > MAX_ITEMS:
            entry["more"] = size - MAX_ITEMS
        return entry

    def step(self, frame, event, returned=None):
        queue = []
        names = user_file_names()
        step = {"event": event, "line": frame.f_lineno, "output": self.output.text}
        if frame.f_code.co_filename != "main.py":
            step["file"] = frame.f_code.co_filename
        if event == "return":
            step["returned"] = self._value(returned, queue)
        stack = []
        while frame is not None:
            if frame.f_code.co_filename in names:
                name = frame.f_code.co_name
                entry = {
                    "name": name,
                    "line": frame.f_lineno,
                    "variables": [
                        [key, self._value(value, queue)]
                        for key, value in frame.f_locals.items()
                        if not key.startswith((".", "__"))
                    ],
                }
                if frame.f_code.co_filename != "main.py":
                    entry["file"] = frame.f_code.co_filename
                stack.append(entry)
            frame = frame.f_back
        step["stack"] = stack[::-1][-20:]
        objects = {}
        while queue and len(objects) < MAX_OBJECTS:
            number, value = queue.pop(0)
            if number not in objects:
                objects[number] = self._object(number, value, queue)
        step["objects"] = list(objects.values())
        self.steps.append(step)

    @property
    def full(self):
        return len(self.steps) >= MAX_STEPS or self.values >= MAX_VALUES


def record(report, target):
    with open("main.py", "rb") as file:
        source = file.read()
    output = _Output()
    recorder = _Recorder(output)
    names = user_file_names()
    forget_extra_modules()

    sent = False

    def send(**extra):
        nonlocal sent
        if sent:
            return
        sent = True
        report(json.dumps({"steps": recorder.steps, "truncated": False, **extra}))

    def trace(frame, event, arg):
        # Python 3.14 writes __annotate__ functions itself, @dataclass calls them.
        if frame.f_code.co_filename not in names or frame.f_code.co_name == "__annotate__":
            return None
        if recorder.full:
            sys.settrace(None)
            send(truncated=True)
            raise SystemExit
        if event == "exception":
            recorder.unwinding.add(frame)
        elif event == "line":
            recorder.unwinding.discard(frame)
            recorder.step(frame, "line")
        elif event == "return":
            # "return" is also reported when an exception leaves the function or a generator pauses.
            paused = frame.f_code.co_flags & (inspect.CO_GENERATOR | inspect.CO_COROUTINE)
            if frame in recorder.unwinding:
                recorder.unwinding.discard(frame)
            elif frame.f_code.co_name == "<module>":
                # Only the end of main.py ends the program, a module of the learner is just imported.
                if frame.f_code.co_filename == "main.py":
                    recorder.step(frame, "end")
            elif not paused:
                recorder.step(frame, "return", arg)
        return trace

    def traced(function):
        sys.settrace(trace)
        try:
            return function()
        finally:
            sys.settrace(None)

    def no_input(*_args):
        raise EOFError("input() does not work in the step view")

    def run_program(compiled, inputs):
        """Like run_program() in run_tests.py: types the lines of a test case into input()."""
        pending = list(inputs)

        def typed_input(prompt=""):
            output.write(str(prompt))
            if not pending:
                raise EOFError("the program asks for more input than this test types")
            line = pending.pop(0)
            output.write(line + "\n")
            return line

        program = types.ModuleType("__main__")
        program.__file__ = "main.py"
        sys.modules["__main__"] = program
        builtins.input = typed_input
        try:
            exec(compiled, program.__dict__)
        except SystemExit:
            # Our own SystemExit ends a recording that is too long, sys.exit() only the program.
            if sent:
                raise
        finally:
            builtins.input = no_input

    main = types.ModuleType("__main__" if target is None else "main")
    main.__file__ = "main.py"
    real = sys.stdout, sys.stderr, builtins.input, sys.modules["__main__"]
    sys.stdout = sys.stderr = output
    builtins.input = no_input
    try:
        compiled = compile(source, "main.py", "exec")
        if target is None:
            sys.modules["__main__"] = main
            traced(lambda: exec(compiled, main.__dict__))
        else:
            tests = {}
            with open("tests.py", "rb") as file:
                exec(compile(file.read(), "tests.py", "exec"), tests)

            def case(name, fn, _expected):
                if name == target:
                    traced(fn)

            if "run_program" in tests:
                tests["run_program"](lambda *inputs: run_program(compiled, inputs), case)
            else:
                # Like a real import. @dataclass looks up the module of the class here.
                sys.modules["main"] = main
                exec(compiled, main.__dict__)
                output.text = ""
                tests["run"](main, case)
    except SystemExit:
        pass
    except SyntaxError as err:
        return send(error=f"SyntaxError: {err.msg}" + (f" (line {err.lineno})" if err.lineno else ""))
    except BaseException as err:
        return send(error=f"{type(err).__name__}: {err}" if str(err) else type(err).__name__)
    finally:
        sys.stdout, sys.stderr, builtins.input, sys.modules["__main__"] = real
    send()
