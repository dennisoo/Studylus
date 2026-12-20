from dataclasses import dataclass


@dataclass
class LineItem:
    customer: str
    qty: int
    price: int


def summarize_orders(rows: list[tuple[str, int, int]]) -> dict[str, int]:
    pass
