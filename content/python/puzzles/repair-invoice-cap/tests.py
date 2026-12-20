def run(mod, case):
    case("invoice_total([4, 4])", lambda: mod.invoice_total([4, 4]), 16)
    case("invoice_total([6, 7])", lambda: mod.invoice_total([6, 7]), 29)
    case("invoice_total([5])", lambda: mod.invoice_total([5]), 11)
    case("invoice_total([])", lambda: mod.invoice_total([]), 0)
    case("invoice_total([3])", lambda: mod.invoice_total([3]), 6)
    case("invoice_total([20])", lambda: mod.invoice_total([20]), 43)
    case("invoice_total([5, 5, 5])", lambda: mod.invoice_total([5, 5, 5]), 33)
    case("invoice_total([7, 7])", lambda: mod.invoice_total([7, 7]), 31)
