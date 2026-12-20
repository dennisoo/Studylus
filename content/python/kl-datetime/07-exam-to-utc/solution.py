from datetime import UTC, datetime


def to_utc(text):
    moment = datetime.fromisoformat(text)
    if moment.tzinfo is None:
        return None
    return moment.astimezone(UTC).isoformat()
