from datetime import date, timedelta

start = date(2026, 2, 26)
end = date(2026, 3, 2)
span = end - start
print(span.days)
print(start + timedelta(weeks=1))
