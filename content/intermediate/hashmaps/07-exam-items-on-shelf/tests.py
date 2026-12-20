def run(mod, case):
    case("items_on_shelf([(\"pen\", \"A\"), (\"cup\", \"B\"), (\"pen\", \"B\")], \"B\")", lambda: mod.items_on_shelf([("pen", "A"), ("cup", "B"), ("pen", "B")], "B"), 2)
    case("items_on_shelf([(\"pen\", \"A\"), (\"cup\", \"B\"), (\"pen\", \"B\")], \"A\")", lambda: mod.items_on_shelf([("pen", "A"), ("cup", "B"), ("pen", "B")], "A"), 0)
    case("items_on_shelf([], \"A\")", lambda: mod.items_on_shelf([], "A"), 0)
    case("items_on_shelf([(\"pen\", \"A\"), (\"pen\", \"A\")], \"A\")", lambda: mod.items_on_shelf([("pen", "A"), ("pen", "A")], "A"), 1)
    case("items_on_shelf([(\"pen\", \"A\"), (\"cup\", \"A\"), (\"pen\", \"B\"), (\"pen\", \"A\")], \"A\")", lambda: mod.items_on_shelf([("pen", "A"), ("cup", "A"), ("pen", "B"), ("pen", "A")], "A"), 2)
