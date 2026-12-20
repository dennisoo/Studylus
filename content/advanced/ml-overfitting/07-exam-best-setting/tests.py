def run(mod, case):
    case("best_setting({1: [70, 80, 90], 3: [85, 85, 85], 5: [60, 70, 80]})", lambda: mod.best_setting({1: [70, 80, 90], 3: [85, 85, 85], 5: [60, 70, 80]}), 3)
    case("best_setting({5: [80, 80], 3: [80, 80], 7: [70, 90]})", lambda: mod.best_setting({5: [80, 80], 3: [80, 80], 7: [70, 90]}), 3)
    case("best_setting({2: [70, 70, 70], 6: [100, 50, 50]})", lambda: mod.best_setting({2: [70, 70, 70], 6: [100, 50, 50]}), 2)
    case("best_setting({1: [60, 70], 2: [65, 65], 4: [50, 50]})", lambda: mod.best_setting({1: [60, 70], 2: [65, 65], 4: [50, 50]}), 1)
    case("best_setting({7: [90]})", lambda: mod.best_setting({7: [90]}), 7)
    case("best_setting({10: [40, 50, 60], 20: [50, 60, 70], 30: [80, 30, 70]})", lambda: mod.best_setting({10: [40, 50, 60], 20: [50, 60, 70], 30: [80, 30, 70]}), 20)

    def keeps_input():
        scores = {3: [80, 90], 1: [85, 85]}
        result = mod.best_setting(scores)
        return [result, scores]

    case("Input stays unchanged", keeps_input, [1, {3: [80, 90], 1: [85, 85]}])
