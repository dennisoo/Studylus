def run(mod, case):
    case("sum_json_categories('[{\"category\": \"books\", \"amount\": 12}, {\"category\": \"food\", \"amount\": 8}, {\"category\": \"books\", \"amount\": 5}]')", lambda: mod.sum_json_categories('[{"category": "books", "amount": 12}, {"category": "food", "amount": 8}, {"category": "books", "amount": 5}]'), {"books": 17, "food": 8})
    case("sum_json_categories('[]')", lambda: mod.sum_json_categories("[]"), {})
    case("sum_json_categories('[{\"category\": \"travel\", \"amount\": 20}, {\"category\": \"travel\", \"amount\": -5}]')", lambda: mod.sum_json_categories('[{"category": "travel", "amount": 20}, {"category": "travel", "amount": -5}]'), {"travel": 15})
