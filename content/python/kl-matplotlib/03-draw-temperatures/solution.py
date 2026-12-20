import matplotlib.pyplot as plt


def draw_temperatures(days, temps):
    fig, ax = plt.subplots()
    ax.plot(days, temps)
    ax.set_title("Temperatures")
    ax.set_xlabel("Day")
    ax.set_ylabel("Temperature")
    return ax
