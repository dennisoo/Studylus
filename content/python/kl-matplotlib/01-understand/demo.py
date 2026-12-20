import matplotlib.pyplot as plt

days = [1, 2, 3, 4]
sales = [5, 7, 6, 9]
fig, ax = plt.subplots()
ax.plot(days, sales, label="sales")
ax.set_title("Sales per day")
ax.set_xlabel("day")
ax.legend()
print(len(ax.lines), ax.get_title())
print([float(v) for v in ax.lines[0].get_ydata()])
print([round(float(v), 1) for v in ax.get_ylim()])
