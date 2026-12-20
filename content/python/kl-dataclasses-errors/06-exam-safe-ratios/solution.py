def safe_ratios(pairs: list[tuple[int, int]]) -> list[float | None]:
    result: list[float | None] = []
    for a, b in pairs:
        try:
            ratio = round(a / b, 2)
        except ZeroDivisionError:
            result.append(None)
        else:
            result.append(ratio)
    return result
