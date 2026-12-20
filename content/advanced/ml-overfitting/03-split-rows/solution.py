from math import ceil


def split_rows(rows, test_share):
    test_count = ceil(len(rows) * test_share)
    split = len(rows) - test_count
    return rows[:split], rows[split:]
