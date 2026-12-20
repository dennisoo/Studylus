import matplotlib.pyplot as plt


def fresh(call):
    plt.close("all")
    return call()


def run(mod, case):
    case("draw_temperatures([1, 2], [5, 7]).get_title()", lambda: fresh(lambda: mod.draw_temperatures([1, 2], [5, 7]).get_title()), "Temperatures")
    case("draw_temperatures([1, 2], [5, 7]).get_xlabel()", lambda: fresh(lambda: mod.draw_temperatures([1, 2], [5, 7]).get_xlabel()), "Day")
    case("draw_temperatures([1, 2], [5, 7]).get_ylabel()", lambda: fresh(lambda: mod.draw_temperatures([1, 2], [5, 7]).get_ylabel()), "Temperature")
    case("[float(t) for t in draw_temperatures([1, 2, 3], [5, 7, 4]).lines[0].get_ydata()]", lambda: fresh(lambda: [float(t) for t in mod.draw_temperatures([1, 2, 3], [5, 7, 4]).lines[0].get_ydata()]), [5.0, 7.0, 4.0])
    case("[float(d) for d in draw_temperatures([4, 5, 6], [5, 7, 4]).lines[0].get_xdata()]", lambda: fresh(lambda: [float(d) for d in mod.draw_temperatures([4, 5, 6], [5, 7, 4]).lines[0].get_xdata()]), [4.0, 5.0, 6.0])
    case("len(draw_temperatures([1, 2], [5, 7]).lines)", lambda: fresh(lambda: len(mod.draw_temperatures([1, 2], [5, 7]).lines)), 1)
