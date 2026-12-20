def run(mod, case):
    case("predict_rent([40, 60, 80], [500, 700, 900], 70)", lambda: mod.predict_rent([40, 60, 80], [500, 700, 900], 70), 800)
    case("predict_rent([30, 50, 70, 90], [420, 560, 790, 910], 60)", lambda: mod.predict_rent([30, 50, 70, 90], [420, 560, 790, 910], 60), 670)
    case("predict_rent([30, 50, 70, 90], [420, 560, 790, 910], 100)", lambda: mod.predict_rent([30, 50, 70, 90], [420, 560, 790, 910], 100), 1010)
    case("predict_rent([20, 40], [300, 300], 35)", lambda: mod.predict_rent([20, 40], [300, 300], 35), 300)

    def keeps_input():
        sizes = [40, 60]
        result = mod.predict_rent(sizes, [500, 700], 50)
        return [result, sizes]

    case("Input stays unchanged", keeps_input, [600, [40, 60]])
