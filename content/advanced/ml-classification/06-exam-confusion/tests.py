def run(mod, case):
    case("confusion([1, 1, 0, 0], [1, 0, 0, 1], 1)", lambda: mod.confusion([1, 1, 0, 0], [1, 0, 0, 1], 1), {'tp': 1, 'fp': 1, 'fn': 1, 'tn': 1})
    case("confusion(['spam', 'ham', 'spam', 'ham', 'ham'], ['spam', 'spam', 'ham', 'ham', 'ham'], 'spam')", lambda: mod.confusion(["spam", "ham", "spam", "ham", "ham"], ["spam", "spam", "ham", "ham", "ham"], "spam"), {'tp': 1, 'fp': 1, 'fn': 1, 'tn': 2})
    case("confusion([1, 1, 1, 0], [1, 0, 0, 1], 1)", lambda: mod.confusion([1, 1, 1, 0], [1, 0, 0, 1], 1), {'tp': 1, 'fp': 1, 'fn': 2, 'tn': 0})
    case("confusion([0, 1, 1, 0], [0, 1, 0, 0], 0)", lambda: mod.confusion([0, 1, 1, 0], [0, 1, 0, 0], 0), {'tp': 2, 'fp': 1, 'fn': 0, 'tn': 1})
    case("confusion([1, 1, 0], [0, 0, 0], 1)", lambda: mod.confusion([1, 1, 0], [0, 0, 0], 1), {'tp': 0, 'fp': 0, 'fn': 2, 'tn': 1})
    case("confusion([], [], 1)", lambda: mod.confusion([], [], 1), {'tp': 0, 'fp': 0, 'fn': 0, 'tn': 0})
