import matplotlib.pyplot as plt


def draw_compare(before, after):
    fig, (left, right) = plt.subplots(1, 2, sharey=True)
    left.plot(before)
    left.set_title("Before")
    right.plot(after)
    right.set_title("After")
    return fig
