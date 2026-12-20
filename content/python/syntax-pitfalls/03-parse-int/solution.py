def parse_int(text, fallback=0):
    try:
        return int(text)
    except ValueError:
        return fallback
