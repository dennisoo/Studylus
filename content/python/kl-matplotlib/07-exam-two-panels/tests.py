import matplotlib.pyplot as plt


def fresh(call):
    plt.close("all")
    return call()


def run(mod, case):
    case("len(draw_compare([1, 2], [3, 4]).axes)", lambda: fresh(lambda: len(mod.draw_compare([1, 2], [3, 4]).axes)), 2)
    case("[ax.get_title() for ax in draw_compare([1, 2], [3, 4]).axes]", lambda: fresh(lambda: [ax.get_title() for ax in mod.draw_compare([1, 2], [3, 4]).axes]), ["Before", "After"])
    case("[[float(v) for v in ax.lines[0].get_ydata()] for ax in draw_compare([1, 2, 3], [30, 20, 10]).axes]", lambda: fresh(lambda: [[float(v) for v in ax.lines[0].get_ydata()] for ax in mod.draw_compare([1, 2, 3], [30, 20, 10]).axes]), [[1.0, 2.0, 3.0], [30.0, 20.0, 10.0]])

    def shared():
        left, right = mod.draw_compare([1, 2], [10, 20]).axes
        return bool(left.get_shared_y_axes().joined(left, right))

    def side_by_side():
        left, right = mod.draw_compare([1, 2], [3, 4]).axes
        return bool(left.get_position().x0 < right.get_position().x0 and left.get_position().y0 == right.get_position().y0)

    case("draw_compare([1, 2], [10, 20]) shares the y axis", lambda: fresh(shared), True)
    case("draw_compare([1, 2], [3, 4]) puts the Axes side by side", lambda: fresh(side_by_side), True)
