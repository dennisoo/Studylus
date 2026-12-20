import matplotlib.pyplot as plt


def plot_limit(xs, ys, limit):
    fig, ax = plt.subplots()
    normal = [(x, y) for x, y in zip(xs, ys) if y <= limit]
    above = [(x, y) for x, y in zip(xs, ys) if y > limit]
    ax.scatter([x for x, _ in normal], [y for _, y in normal], label="normal")
    ax.scatter([x for x, _ in above], [y for _, y in above], color="red", label="above limit")
    ax.legend()
    return ax
