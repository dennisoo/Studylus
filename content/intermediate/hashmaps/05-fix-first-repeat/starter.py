def first_repeat(codes):
    seen = set()
    for code in codes:
        seen.add(code)
        if code in seen:
            return code
    return None
