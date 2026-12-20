import matplotlib.pyplot as plt

fig, ax = plt.subplots()
ax.plot([1, 2, 3], [2, 4, 6])
ax.plot([1, 2, 3], [3, 3, 3])
ax.scatter([1, 2], [5, 6])
ax.set_title("First")
ax.set_title("Second")
print(len(ax.lines))
print(ax.get_title())
print(len(ax.collections))
