import matplotlib.pyplot as plt


def fresh(call):
    plt.close("all")
    return call()


def run(mod, case):
    def points(xs, ys, limit, group):
        return fresh(lambda: mod.plot_limit(xs, ys, limit).collections[group].get_offsets().tolist())

    case("plot_limit([1, 2, 3, 4], [4, 9, 5, 6], 5).collections[0].get_offsets().tolist()", lambda: points([1, 2, 3, 4], [4, 9, 5, 6], 5, 0), [[1.0, 4.0], [3.0, 5.0]])
    case("plot_limit([1, 2, 3, 4], [4, 9, 5, 6], 5).collections[1].get_offsets().tolist()", lambda: points([1, 2, 3, 4], [4, 9, 5, 6], 5, 1), [[2.0, 9.0], [4.0, 6.0]])
    case("plot_limit([1, 2], [4, 3], 10).collections[1].get_offsets().tolist()", lambda: points([1, 2], [4, 3], 10, 1), [])
    case("plot_limit([1, 2], [4, 3], 0).collections[0].get_offsets().tolist()", lambda: points([1, 2], [4, 3], 0, 0), [])
    case("[t.get_text() for t in plot_limit([1, 2], [4, 9], 5).get_legend().get_texts()]", lambda: fresh(lambda: [t.get_text() for t in mod.plot_limit([1, 2], [4, 9], 5).get_legend().get_texts()]), ["normal", "above limit"])
    case("len(plot_limit([1, 2], [4, 9], 5).collections)", lambda: fresh(lambda: len(mod.plot_limit([1, 2], [4, 9], 5).collections)), 2)

    def colors_differ():
        normal, above = mod.plot_limit([1, 2], [4, 9], 5).collections
        return any(get(normal).tolist() != get(above).tolist() for get in (lambda g: g.get_facecolor(), lambda g: g.get_edgecolor()))

    case("The two groups have different colors", lambda: fresh(colors_differ), True)
