def run(mod, case):
    case("top_category([{'category': 'books', 'amount': 10}, {'category': 'food', 'amount': 15}, {'category': 'books', 'amount': 8}])", lambda: mod.top_category([{"category": "books", "amount": 10}, {"category": "food", "amount": 15}, {"category": "books", "amount": 8}]), "books")
    case("top_category([])", lambda: mod.top_category([]), None)
    case("top_category([{'category': 'zeta', 'amount': 20}, {'category': 'alpha', 'amount': 20}])", lambda: mod.top_category([{"category": "zeta", "amount": 20}, {"category": "alpha", "amount": 20}]), "alpha")
