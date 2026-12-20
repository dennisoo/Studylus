from datetime import date, timedelta


def last_day(year, month):
    if month == 12:
        following = date(year + 1, 1, 1)
    else:
        following = date(year, month + 1, 1)
    return (following - timedelta(days=1)).isoformat()
