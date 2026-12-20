from pathlib import PurePosixPath


def get_extension(path: str) -> str:
    return PurePosixPath(path).suffix.lower()
