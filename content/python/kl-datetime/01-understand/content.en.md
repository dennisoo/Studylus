## Let Python do the calendar

Months have 28 to 31 days, and some years are leap years. The module `datetime` knows all that. A `date` minus a `date` is a **`timedelta`**, a span of time. A `date` plus a `timedelta` is a `date` again:

```python
from datetime import date, timedelta

start = date(2026, 1, 30)
end = date(2026, 2, 2)
print((end - start).days)
print(start + timedelta(days=3))
```

Output:

```text
3
2026-02-02
```

The difference counts the **steps** from day to day, not the days themselves:

```figure
{"type":"cells","alt":"The four days January 30, January 31, February 1 and February 2. The difference between the first and the last one is 3 steps, although 4 days are shown.","caption":"4 days, but only 3 steps between them. If both the first and the last day count, add 1.","rows":[{"items":["Jan 30","Jan 31","Feb 1","Feb 2"],"below":["start","+1","+2","+3"],"on":[0,3]}]}
```

Dates can be compared: `<` means *earlier*. There is no `timedelta(months=1)`, because a month has no fixed length.

## A day with a time

`datetime` adds hours, minutes and seconds. A span is stored as full days plus the remaining seconds, and that leads to a typical mistake:

```python
from datetime import datetime

start = datetime(2026, 5, 1, 20, 0)
end = datetime(2026, 5, 3, 21, 30)
span = end - start
print(span)
print(span.days, span.seconds)
print(span.total_seconds())
```

Output:

```text
2 days, 1:30:00
2 5400
178200.0
```

`span.seconds` is only what **remains** after the full days. For the whole span, use `total_seconds()`.

## Reading and writing dates

The safest format for files and APIs is ISO 8601: `2026-05-01` or `2026-05-01T20:00:00`. Year first, so the texts even sort by time, as long as they all use the same time zone. `isoformat()` writes it and `fromisoformat()` reads it.

For all other formats you describe the text with codes. `strptime` **p**arses a text, `strftime` **f**ormats a date:

```python
from datetime import datetime

moment = datetime.strptime("24.12.2026 18:05", "%d.%m.%Y %H:%M")
print(moment.isoformat())
print(moment.strftime("%Y/%m/%d"))
```

Output:

```text
2026-12-24T18:05:00
2026/12/24
```

The codes are case-sensitive: `%m` is the month and `%M` the minute, `%Y` is `2026` and `%y` only `26`. If the text does not fit, `strptime` raises a `ValueError`.

## Which 12 o'clock?

`datetime(2026, 7, 1, 12, 0)` does not say where on earth it is 12 o'clock. Such an object is called **naive**. An **aware** datetime also knows its distance from UTC, the world's reference time. This distance is called the **UTC offset**. At the end of an ISO text it looks like `+02:00`:

```python
from datetime import UTC, datetime

berlin = datetime.fromisoformat("2026-07-01T12:00:00+02:00")
london = datetime.fromisoformat("2026-07-01T11:00:00+01:00")
print(berlin == london)
print(berlin.astimezone(UTC).isoformat())
print(datetime(2026, 7, 1, 12, 0).tzinfo)
```

Output:

```text
True
2026-07-01T10:00:00+00:00
None
```

Both texts mean the same moment. `astimezone(UTC)` converts it, while `replace(tzinfo=UTC)` would only put a new label on it, and then it means a different moment. Naive and aware objects do not mix: subtracting them raises a `TypeError`.

A good rule is to store and compare times in UTC, and convert to local time only for display. `datetime.now(UTC)` gives the current moment.
