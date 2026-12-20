import matplotlib.pyplot as plt

SHOP = {"tea": 3, "milk": 5, "cake": 1}
AREAS = {"north": 12, "south": 30, "east": 7, "west": 21}


def fresh(call):
    plt.close("all")
    return call()


def labels(ax):
    return [t.get_text() for t in ax.get_xticklabels()]


def heights(ax):
    return [float(p.get_height()) for p in ax.patches]


def run(mod, case):
    case("[t.get_text() for t in draw_totals({\"tea\": 3, \"milk\": 5, \"cake\": 1}).get_xticklabels()]", lambda: fresh(lambda: labels(mod.draw_totals(SHOP))), ["milk", "tea", "cake"])
    case("[float(p.get_height()) for p in draw_totals({\"tea\": 3, \"milk\": 5, \"cake\": 1}).patches]", lambda: fresh(lambda: heights(mod.draw_totals(SHOP))), [5.0, 3.0, 1.0])
    case("[t.get_text() for t in draw_totals({\"north\": 12, \"south\": 30, \"east\": 7, \"west\": 21}).get_xticklabels()]", lambda: fresh(lambda: labels(mod.draw_totals(AREAS))), ["south", "west", "north", "east"])
    case("[float(p.get_height()) for p in draw_totals({\"north\": 12, \"south\": 30, \"east\": 7, \"west\": 21}).patches]", lambda: fresh(lambda: heights(mod.draw_totals(AREAS))), [30.0, 21.0, 12.0, 7.0])
    case('len(draw_totals({"only": 4}).patches)', lambda: fresh(lambda: len(mod.draw_totals({"only": 4}).patches)), 1)

    def keeps_input():
        totals = {"tea": 3, "milk": 5}
        ax = mod.draw_totals(totals)
        return [len(ax.patches), list(totals.items())]

    case("Input stays unchanged", lambda: fresh(keeps_input), [2, [("tea", 3), ("milk", 5)]])
