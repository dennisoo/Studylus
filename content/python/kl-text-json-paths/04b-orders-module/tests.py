import json
import tempfile
from pathlib import Path


def with_file(orders_list, action):
    """Write orders_list as JSON into a new temporary file and call action(path)."""
    with tempfile.TemporaryDirectory() as folder:
        path = Path(folder) / "data.json"
        path.write_text(json.dumps(orders_list), encoding="utf-8")
        return action(path)


def run(mod, case):
    # Imported here, after main.py: this is the module main.py uses.
    import orders

    two = [
        {"id": 1, "customer": "Zoe", "amount": 7},
        {"id": 2, "customer": "Kai", "amount": 3},
    ]
    same = [{"id": i, "customer": "Kai", "amount": i} for i in (1, 2, 3)]
    case("totals_per_customer()", lambda: mod.totals_per_customer(), {"Ada": 55, "Ben": 52, "Cleo": 8})
    case("orders.load_orders('orders.json')[0]", lambda: orders.load_orders("orders.json")[0], {"id": 1, "customer": "Ada", "amount": 30})
    case("len(orders.load_orders('orders.json'))", lambda: len(orders.load_orders("orders.json")), 5)
    case("load_orders(file with 2 orders, as text)", lambda: with_file(two, lambda p: orders.load_orders(str(p))), two)
    case("load_orders(file with 2 orders, as Path)", lambda: with_file(two, lambda p: orders.load_orders(p)), two)
    case("load_orders(file with [])", lambda: with_file([], lambda p: orders.load_orders(str(p))), [])
    case("totals_per_customer(file with [])", lambda: with_file([], lambda p: mod.totals_per_customer(str(p))), {})
    case("totals_per_customer(file with 1 order)", lambda: with_file(two[:1], lambda p: mod.totals_per_customer(str(p))), {"Zoe": 7})
    case("totals_per_customer(file with 3 orders of one customer)", lambda: with_file(same, lambda p: mod.totals_per_customer(str(p))), {"Kai": 6})
    case(
        "totals_per_customer(file with a total of 0 and a refund)",
        lambda: with_file(
            [{"id": 1, "customer": "Ann", "amount": 0}, {"id": 2, "customer": "Bo", "amount": 9}, {"id": 3, "customer": "Bo", "amount": -9}],
            lambda p: mod.totals_per_customer(str(p)),
        ),
        {"Ann": 0, "Bo": 0},
    )
