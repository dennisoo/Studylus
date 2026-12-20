from datetime import date


def days_late(due, returned):
    span = date.fromisoformat(returned) - date.fromisoformat(due)
    return max(0, span.days)
