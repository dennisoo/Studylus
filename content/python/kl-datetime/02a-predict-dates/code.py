from datetime import date, timedelta

day = date(2024, 2, 28)
print(day + timedelta(days=2))
print((date(2024, 3, 1) - date(2024, 2, 1)).days)
print(date(2024, 12, 31) < date(2025, 1, 1))
print(date(2025, 1, 1) - date(2025, 1, 1) == timedelta(0))
