from datetime import datetime


def duration_minutes(start, end):
    span = datetime.fromisoformat(end) - datetime.fromisoformat(start)
    return span.seconds // 60
