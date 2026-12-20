def first_repeat(codes):
    seen = set()
    for code in codes:
        if code in seen:
            return code
        seen.add(code)
    return None
