from datetime import datetime

start = datetime(2026, 3, 1, 22, 0)
end = datetime(2026, 3, 3, 0, 0)
span = end - start
print(span)
print(span.days)
print(span.seconds)
print(span.total_seconds())
