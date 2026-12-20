def run(mod, case):
    case("wrong_fields({'item': '', 'amount': 11})", lambda: mod.wrong_fields({'item': '', 'amount': 11}), ["item", "amount"])
    case("wrong_fields({'item': 'pen', 'amount': 1})", lambda: mod.wrong_fields({'item': 'pen', 'amount': 1}), [])
    case("wrong_fields({'item': 'p', 'amount': 10})", lambda: mod.wrong_fields({'item': 'p', 'amount': 10}), [])
    case("wrong_fields({'item': 'pen', 'amount': 0})", lambda: mod.wrong_fields({'item': 'pen', 'amount': 0}), ["amount"])
    case("wrong_fields({'amount': 'two'})", lambda: mod.wrong_fields({'amount': 'two'}), ["item", "amount"])
