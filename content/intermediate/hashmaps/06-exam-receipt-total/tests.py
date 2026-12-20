def run(mod, case):
    case("receipt_total({\"tea\": 250, \"cake\": 400}, [\"tea\", \"cake\", \"tea\"])", lambda: mod.receipt_total({"tea": 250, "cake": 400}, ["tea", "cake", "tea"]), 900)
    case("receipt_total({\"tea\": 250}, [])", lambda: mod.receipt_total({"tea": 250}, []), 0)
    case("receipt_total({}, [\"tea\"])", lambda: mod.receipt_total({}, ["tea"]), 0)
    case("receipt_total({\"tea\": 250, \"cake\": 400}, [\"tea\", \"juice\"])", lambda: mod.receipt_total({"tea": 250, "cake": 400}, ["tea", "juice"]), 250)
