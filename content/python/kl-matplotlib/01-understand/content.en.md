## One picture, one or more charts

Think of a **Figure** as a sheet of paper. On it you place one or more charts. Each chart is an **Axes**. The name is confusing, because an Axes is not only the two axes (x and y): it is the whole chart with its frame, labels, title and the data inside.

```figure
{"type":"stack","alt":"Three boxes on top of each other. The Figure holds the Axes. The Axes holds the drawn data, the title, the axis labels and the legend.","caption":"A Figure contains Axes. An Axes contains what you see in a chart.","items":[{"text":"Figure","note":"the whole picture, created by plt.subplots()"},{"text":"Axes","note":"one chart: ax.set_title(...), ax.set_xlabel(...), ax.legend()"},{"text":"Drawn data","note":"lines, points, bars: ax.plot(...), ax.scatter(...), ax.bar(...), ax.hist(...)"}]}
```

## Draw, label, show

```python
import matplotlib.pyplot as plt

days = [1, 2, 3, 4]
sales = [5, 7, 6, 9]

fig, ax = plt.subplots()
ax.plot(days, sales, label="sales")
ax.set_title("Sales per day")
ax.set_xlabel("day")
ax.set_ylabel("cups")
ax.legend()
plt.show()
```

`plt.subplots()` returns the Figure and the Axes. Everything you want to change in the chart is a method of `ax`. This is the **object style**. There is also a shorter style where you write `plt.plot(...)` and Matplotlib picks the current Axes for you. It works, but it hides which chart you change, so this course uses `ax`.

A chart needs three things so that others can read it: a **title**, **labels with units** on both axes, and a **legend** as soon as there is more than one thing to tell apart. `plt.show()` shows the result. In the app, the picture appears below the code.

## Ask the Axes what it holds

The Axes remembers everything you drew. That is also how you test a chart without looking at it:

```python
import matplotlib.pyplot as plt

fig, ax = plt.subplots()
ax.plot([1, 2, 3, 4], [5, 7, 6, 9], label="sales")
ax.set_title("Sales per day")
print(len(ax.lines), ax.get_title())
print([float(v) for v in ax.lines[0].get_ydata()])
print([round(float(v), 1) for v in ax.get_ylim()])
plt.show()
```

Output:

```text
1 Sales per day
[5.0, 7.0, 6.0, 9.0]
[4.8, 9.2]
```

`ax.lines` is the list of lines. The y limits are not 5 and 9: Matplotlib adds a margin of 5 percent of the range on each side.

## Which chart answers which question?

First ask what you want to know, then pick the chart.

```figure
{"type":"flow","alt":"A decision list with three questions and a last case. Order matters, for example days in a row: use a line chart with ax.plot(x, y). Two values per item: use a scatter plot with ax.scatter(x, y). One total per category: use a bar chart with ax.bar(names, values). Otherwise, to see how values are spread: use a histogram with ax.hist(values).","caption":"The first question that fits decides. If none fits, a histogram shows how the values are spread.","yes":"yes","no":"no","steps":[{"ask":"Order matters (e.g. days)?","then":"line: ax.plot(x, y)"},{"ask":"Two values per item?","then":"scatter: ax.scatter(x, y)"},{"ask":"One total per category?","then":"bar: ax.bar(names, values)"}],"otherwise":"histogram: ax.hist(values)"}
```

A **histogram** sorts the values into **bins** (ranges) and counts how many fall into each one. With `bins=[0, 5, 10, 15, 25]` the bins are 0 to 5, 5 to 10, 10 to 15 and 15 to 25. A value on an edge belongs to the bin on its right. Only the very last bin also includes its right edge. `ax.hist` returns the counts, the edges, and the drawn bars.

```python
import matplotlib.pyplot as plt

minutes = [3, 5, 5, 6, 8, 9, 9, 9, 12, 14, 15, 21]

fig, ax = plt.subplots()
counts, edges, _ = ax.hist(minutes, bins=[0, 5, 10, 15, 25])
ax.set_title("Waiting time")
ax.set_xlabel("minutes")
ax.set_ylabel("people")
print([int(c) for c in counts])
plt.show()
```

Output:

```text
[1, 7, 2, 2]
```

## Read charts critically

A bar stands for an amount, so its height has to be compared to zero. If the y axis starts higher up, a tiny difference looks huge. The two pictures below show the same data: A is 50 and B is 52.

```figure
{"type":"points","alt":"Two dashed bars, A at 50 and B at 52. The y axis starts at 0, so both bars are almost equally tall.","caption":"The y axis starts at 0. B is a little taller than A.","xLabel":"group","yLabel":"value","x":[0,3],"y":[0,60],"groups":[{"label":"A","points":[[1,50]]},{"label":"B","points":[[2,52]],"on":true}],"lines":[{"points":[[1,0],[1,50]],"dashed":true},{"points":[[2,0],[2,52]],"dashed":true,"on":true}]}
```

```figure
{"type":"points","alt":"The same two dashed bars, but the y axis starts at 48. Bar A is 2 units high and bar B is 4 units high, so B looks twice as tall as A.","caption":"The y axis starts at 48. Now B looks twice as tall as A, although the data did not change.","xLabel":"group","yLabel":"value","x":[0,3],"y":[48,53],"groups":[{"label":"A","points":[[1,50]]},{"label":"B","points":[[2,52]],"on":true}],"lines":[{"points":[[1,48],[1,50]],"dashed":true},{"points":[[2,48],[2,52]],"dashed":true,"on":true}]}
```

You can make the same pair with `set_ylim`. `plt.subplots(1, 2)` creates two Axes next to each other and returns them as a pair:

```python
import matplotlib.pyplot as plt

fig, (left, right) = plt.subplots(1, 2)
for ax in (left, right):
    ax.bar(["A", "B"], [50, 52])
right.set_ylim(48, 53)
left.set_title("starts at 0")
right.set_title("starts at 48")
plt.show()
```

When you read a bar chart, look at where the y axis starts. When you draw one, keep it at 0. A line chart is different: there only the trend matters, so a cut axis is acceptable if it is clearly labeled.
