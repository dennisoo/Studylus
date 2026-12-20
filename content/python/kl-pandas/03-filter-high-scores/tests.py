def run(mod, case):
    case("top_scorers([{'name': 'Zoe', 'score': 80}, {'name': 'Ada', 'score': 95}, {'name': 'Ben', 'score': 70}, {'name': 'Bea', 'score': 80}], 80)", lambda: mod.top_scorers([{"name": "Zoe", "score": 80}, {"name": "Ada", "score": 95}, {"name": "Ben", "score": 70}, {"name": "Bea", "score": 80}], 80), ["Ada", "Bea", "Zoe"])
    case("top_scorers([], 80)", lambda: mod.top_scorers([], 80), [])
    case("top_scorers([{'name': 'Kai', 'score': 50}], 90)", lambda: mod.top_scorers([{"name": "Kai", "score": 50}], 90), [])
