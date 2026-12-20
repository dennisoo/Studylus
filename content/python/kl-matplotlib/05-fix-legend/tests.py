import matplotlib.pyplot as plt


def fresh(call):
    plt.close("all")
    return call()


def run(mod, case):
    case("[t.get_text() for t in plot_sales([1, 2], [3, 4], [2, 2]).get_legend().get_texts()]", lambda: fresh(lambda: [t.get_text() for t in mod.plot_sales([1, 2], [3, 4], [2, 2]).get_legend().get_texts()]), ["this year", "last year"])
    case("len(plot_sales([1, 2], [3, 4], [2, 2]).lines)", lambda: fresh(lambda: len(mod.plot_sales([1, 2], [3, 4], [2, 2]).lines)), 2)
    case("[float(v) for v in plot_sales([1, 2, 3], [3, 4, 9], [2, 2, 1]).lines[0].get_ydata()]", lambda: fresh(lambda: [float(v) for v in mod.plot_sales([1, 2, 3], [3, 4, 9], [2, 2, 1]).lines[0].get_ydata()]), [3.0, 4.0, 9.0])
    case("[float(v) for v in plot_sales([1, 2, 3], [3, 4, 9], [2, 2, 1]).lines[1].get_ydata()]", lambda: fresh(lambda: [float(v) for v in mod.plot_sales([1, 2, 3], [3, 4, 9], [2, 2, 1]).lines[1].get_ydata()]), [2.0, 2.0, 1.0])
