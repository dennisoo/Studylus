import re


def extract_integers(text: str) -> list[int]:
    return [int(token) for token in re.findall(r"-?\d+", text)]
