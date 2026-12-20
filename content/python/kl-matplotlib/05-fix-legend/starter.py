import matplotlib.pyplot as plt


def plot_sales(months, this_year, last_year):
    fig, ax = plt.subplots()
    ax.plot(months, this_year)
    ax.plot(months, last_year)
    ax.legend()
    return ax
