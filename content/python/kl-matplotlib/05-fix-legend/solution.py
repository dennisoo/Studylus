import matplotlib.pyplot as plt


def plot_sales(months, this_year, last_year):
    fig, ax = plt.subplots()
    ax.plot(months, this_year, label="this year")
    ax.plot(months, last_year, label="last year")
    ax.legend()
    return ax
