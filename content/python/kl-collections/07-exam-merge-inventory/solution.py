from collections import Counter


def merge_inventory(batches):
    totals = Counter()
    for batch in batches:
        totals.update(batch)
    return {name: qty for name, qty in totals.items() if qty > 0}
