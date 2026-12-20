def parse_positive_ints(items: list[str]) -> list[int]:
    result: list[int] = []
    for text in items:
        try:
            value = int(text)
        except ValueError:
            continue
        if value > 0:
            result.append(value)
    return result
