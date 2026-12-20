Write `plot_limit(xs, ys, limit)`. `xs` and `ys` are lists of numbers of the same length, and `limit` is a number.

Create a figure with one Axes and draw **two scatter groups** with `ax.scatter`, in this order:

1. the points with `y <= limit`, labeled `"normal"`
2. the points with `y > limit`, labeled `"above limit"`, in a different color

Always draw both groups, even if one of them has no points. A point whose y value is exactly `limit` is normal. Keep the order of the points. Show a legend with `ax.legend()` and return the Axes.

Do not call `plt.show()`.
