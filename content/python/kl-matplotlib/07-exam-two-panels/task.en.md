Write `draw_compare(before, after)`. `before` and `after` are non-empty lists of numbers.

Create **one figure with two Axes next to each other** (one row, two columns) that **share the y axis**, so that both charts can be compared at the same scale.

- Left Axes: one line chart of `before`, title `"Before"`
- Right Axes: one line chart of `after`, title `"After"`

Draw each list with `ax.plot(values)`, so the x positions are 0, 1, 2 and so on. Return the **Figure** (not the Axes). Do not call `plt.show()`.
