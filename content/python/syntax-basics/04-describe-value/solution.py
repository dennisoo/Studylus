def describe_value(value):
    if value is None:
        return "missing"
    if not value:
        return "empty"
    return f"ok: {value}"
