# The files next to main.py of an exercise with several files (a module, a data file).
# Runs first, the other scripts use its functions. Each worker handles one run, but inside one test
# run the code of the learner and the model solution follow each other, so the files on disk and the
# imported modules are replaced explicitly between them.
import importlib.abc
import importlib.machinery
import json
import os
import sys

# Nothing may write a .pyc file next to the files: it could be read again by a later run.
sys.dont_write_bytecode = True

_state = {"files": {}, "editable": set(), "solution": {}, "written": []}


class _ExtraFinder(importlib.abc.MetaPathFinder):
    """Imports `orders` from orders.py in the working folder, under that exact file name."""

    names = frozenset()

    def find_spec(self, name, path=None, target=None):
        if path is not None or name not in self.names:
            return None
        origin = f"{name}.py"
        # The relative path (not an absolute one) is what a traceback shows.
        spec = importlib.machinery.ModuleSpec(name, importlib.machinery.SourceFileLoader(name, origin), origin=origin)
        spec.has_location = True
        return spec


_finder = _ExtraFinder()
sys.meta_path.insert(0, _finder)


def _write_files(files):
    for name in _state["written"]:
        if name not in files and os.path.exists(name):
            os.remove(name)
    for name, text in files.items():
        with open(name, "wb") as file:
            file.write(text.encode("utf-8"))
    _state["written"] = list(files)
    forget_extra_modules()
    _finder.names = frozenset(name[:-3] for name in files if name.endswith(".py"))


def forget_extra_modules():
    """A module imported earlier must not be found again by the next run."""
    for name in list(_finder.names):
        sys.modules.pop(name, None)


def set_extra_files(config_json):
    """config: {"files": name -> text, "editable": [names] (default: all), "solution": name -> text}."""
    config = json.loads(config_json)
    files = config.get("files") or {}
    editable = config.get("editable")
    _state["files"] = files
    _state["editable"] = set(files if editable is None else editable)
    _state["solution"] = config.get("solution") or {}
    _write_files(files)


def extra_module_names():
    return _finder.names


def user_py_files():
    """Python files of the learner besides main.py: name -> bytes. Read-only files are not the learner's."""
    result = {}
    for name in _state["files"]:
        if name.endswith(".py") and name in _state["editable"]:
            result[name] = _state["files"][name].encode("utf-8")
    return result


def user_file_names():
    """File names under which code of the learner runs, as the traceback and the tracer see them."""
    return {"main.py", *user_py_files()}


class model_solution_files:
    """with: the files on disk are those of the model solution, the learner's are put back afterwards."""

    def __enter__(self):
        _write_files(_state["solution"] or _state["files"])

    def __exit__(self, *_exc):
        _write_files(_state["files"])
