def run(mod, case):
    case("clamp_negative_qty([{'item': 'pen', 'qty': -3}, {'item': 'book', 'qty': 4}])", lambda: mod.clamp_negative_qty([{"item": "pen", "qty": -3}, {"item": "book", "qty": 4}]), [0, 4])
    case("clamp_negative_qty([])", lambda: mod.clamp_negative_qty([]), [])
    case("clamp_negative_qty([{'item': 'a', 'qty': -1}, {'item': 'b', 'qty': 0}, {'item': 'c', 'qty': -5}])", lambda: mod.clamp_negative_qty([{"item": "a", "qty": -1}, {"item": "b", "qty": 0}, {"item": "c", "qty": -5}]), [0, 0, 0])
