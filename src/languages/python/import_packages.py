# Imports the libraries that main.py and the files next to it use before any time limit starts: the first import of
# scikit-learn alone takes several seconds. Errors are left for the real run, which reports them.
import ast
import importlib
import sys


def import_packages(source):
    try:
        tree = ast.parse(source)
    except (SyntaxError, ValueError):
        return
    for node in ast.walk(tree):
        if isinstance(node, ast.Import):
            names = [alias.name for alias in node.names]
        elif isinstance(node, ast.ImportFrom) and node.module and not node.level:
            names = [node.module]
        else:
            continue
        for name in names:
            top = name.partition(".")[0]
            # A module of the exercise is the learner's code: it runs under the time limit, not here.
            if top not in sys.stdlib_module_names and top not in extra_module_names():
                try:
                    importlib.import_module(name)
                except Exception:
                    pass
