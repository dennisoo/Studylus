def get_extension(path: str) -> str:
    if "." not in path:
        return ""
    return "." + path.split(".")[-1].lower()
