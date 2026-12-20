from dataclasses import dataclass


@dataclass
class LineItem:
    customer: str
    qty: int
    price: int


def summarize_orders(rows: list[tuple[str, int, int]]) -> dict[str, int]:
    totals: dict[str, int] = {}
    for customer, qty, price in rows:
        item = LineItem(customer, qty, price)
        if item.qty > 0 and item.price >= 0:
            totals[item.customer] = totals.get(item.customer, 0) + item.qty * item.price
    return totals
