from collections import defaultdict
from pathlib import PurePosixPath


def group_by_suffix(paths: list[str]) -> dict[str, list[str]]:
    groups: defaultdict[str, list[str]] = defaultdict(list)
    for path in paths:
        groups[PurePosixPath(path).suffix.lower()].append(path)
    return dict(groups)
