def run(mod, case):
    case("sales_by_region([{'region': 'west', 'amount': 12}, {'region': 'east', 'amount': 5}, {'region': 'west', 'amount': 8}])", lambda: mod.sales_by_region([{"region": "west", "amount": 12}, {"region": "east", "amount": 5}, {"region": "west", "amount": 8}]), {"east": 5, "west": 20})
    case("sales_by_region([])", lambda: mod.sales_by_region([]), {})
    case("sales_by_region([{'region': 'north', 'amount': 100}])", lambda: mod.sales_by_region([{"region": "north", "amount": 100}]), {"north": 100})
