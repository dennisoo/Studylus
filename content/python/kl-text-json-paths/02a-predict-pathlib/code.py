from pathlib import PurePosixPath

base = PurePosixPath("v2.0/docs")
report = base / "summary.md"
renamed = report.with_suffix(".txt")
hidden = PurePosixPath("v2.0/.gitignore")
print(report.stem, report.suffix)
print(renamed.as_posix())
print(repr(hidden.suffix))
