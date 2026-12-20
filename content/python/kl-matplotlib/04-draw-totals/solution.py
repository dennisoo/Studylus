import matplotlib.pyplot as plt


def draw_totals(totals):
    pairs = sorted(totals.items(), key=lambda pair: pair[1], reverse=True)
    fig, ax = plt.subplots()
    ax.bar([name for name, _ in pairs], [value for _, value in pairs])
    return ax
