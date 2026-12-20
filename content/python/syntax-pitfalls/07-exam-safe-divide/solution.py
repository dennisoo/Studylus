def safe_divide(a, b, fallback=0.0):
    try:
        return a / b
    except ZeroDivisionError:
        return fallback
