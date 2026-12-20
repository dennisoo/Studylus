def run(mod, case):
    case("average_filled_score([{'name': 'Ada', 'score': 8}, {'name': 'Ben', 'score': None}])", lambda: mod.average_filled_score([{"name": "Ada", "score": 8}, {"name": "Ben", "score": None}]), 4.0)
    case("average_filled_score([])", lambda: mod.average_filled_score([]), 0.0)
    case("average_filled_score([{'name': 'A', 'score': 5}, {'name': 'B', 'score': 10}])", lambda: mod.average_filled_score([{"name": "A", "score": 5}, {"name": "B", "score": 10}]), 7.5)
    case("average_filled_score([{'name': 'A', 'score': None}, {'name': 'B', 'score': None}])", lambda: mod.average_filled_score([{"name": "A", "score": None}, {"name": "B", "score": None}]), 0.0)
