def run(mod, case):
    case("group_by_suffix(['src/app.py', 'v1.0/README', 'test.PY'])", lambda: mod.group_by_suffix(["src/app.py", "v1.0/README", "test.PY"]), {".py": ["src/app.py", "test.PY"], "": ["v1.0/README"]})
    case("group_by_suffix([])", lambda: mod.group_by_suffix([]), {})
    case("group_by_suffix(['.env', 'a/b.TXT', 'c.txt'])", lambda: mod.group_by_suffix([".env", "a/b.TXT", "c.txt"]), {"": [".env"], ".txt": ["a/b.TXT", "c.txt"]})
