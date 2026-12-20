## A rule with an input and an output

A taxi costs 1 euro to start and 2 euros for every kilometre. Give the rule a distance, and it gives back a price:

```figure
{"type":"cells","alt":"A table with two rows. Distance in km: 0, 1, 2, 3. Price in euros: 1, 3, 5, 7.","caption":"Put in a distance, get out a price. The same distance always gives the same price.","rows":[{"label":"km","items":[0,1,2,3],"above":["in","in","in","in"]},{"label":"price","items":[1,3,5,7],"above":["out","out","out","out"],"on":[0,1,2,3]}]}
```

Such a rule is a **function**: one input goes in, one output comes out. A Python function is exactly this idea:

```python
def price(km):
    return 2 * km + 1


print(price(3))
```
Output:
```text
7
```

In maths the rule is often called $f$, and $f(3)$ means "the output for the input 3". Here $f(3) = 7$, because $f(x) = 2x + 1$.

## The picture of a function

Every pair becomes a point $(x, f(x))$: the input goes along, the output goes up. For the taxi, the four points lie on one straight line.

```figure
{"type":"points","alt":"Four points at (0, 1), (1, 3), (2, 5) and (3, 7). A straight line rises through all of them.","caption":"Each point is one pair from the table. The line shows the prices between and beyond them.","xLabel":"x (km)","yLabel":"f(x) (euros)","x":[-1,5],"y":[-2,10],"groups":[{"label":"pairs (x, f(x))","points":[[0,1],[1,3],[2,5],[3,7]]}],"lines":[{"points":[[-1,-1],[4,9]],"on":true,"label":"f"}]}
```

## Slope and intercept

Every straight line that is not vertical can be written as

```math
y = \text{slope} \cdot x + \text{intercept}
```

- The **intercept** is the value at $x = 0$: where the line starts on the vertical axis. The taxi starts at 1.
- The **slope** says how much $y$ grows when $x$ grows by 1. Every kilometre adds 2.

To measure the slope between two points, look at the step from one to the other. How far up is it (**rise**), and how far across (**run**)?

```figure
{"type":"points","alt":"The line through (1, 3) and (3, 7). A dashed horizontal line from (1, 3) to (3, 3) is the run of 2. A dashed vertical line from (3, 3) to (3, 7) is the rise of 4.","caption":"Run 2, rise 4: the slope is $4 / 2 = 2$.","xLabel":"x","yLabel":"y","x":[0,5],"y":[0,9],"groups":[{"label":"two points","points":[[1,3],[3,7]]}],"lines":[{"points":[[0,1],[4,9]],"on":true,"label":"line"},{"points":[[1,3],[3,3]],"dashed":true,"label":"run"},{"points":[[3,3],[3,7]],"dashed":true,"label":"rise"}]}
```

```math
\text{slope} = \frac{\text{rise}}{\text{run}} = \frac{y_2 - y_1}{x_2 - x_1}
```

Here $(x_1, y_1)$ and $(x_2, y_2)$ are the two points. The small numbers just tell the points apart.

- A **positive** slope rises from left to right, a **negative** slope falls, and a slope of **0** is flat.
- It does not matter which point is first, as long as you use the same order for $y$ and for $x$. Swapping both signs cancels out.
- If both points have the same $x$, the run is 0 and you cannot divide. A straight up line is not a function: one $x$ would have many outputs. We call such a pair a **vertical** line and do not accept it.

## A line through two points

Two points are enough to find the whole line. First the slope from rise and run. Then the intercept: you know $y = \text{slope} \cdot x + \text{intercept}$ for one of the points, so $\text{intercept} = y - \text{slope} \cdot x$.

```python
def line_through(p, q):
    slope = (q[1] - p[1]) / (q[0] - p[0])
    intercept = p[1] - slope * p[0]
    return slope, intercept


print(line_through((1, 3), (3, 7)))
```
Output:
```text
(2.0, 1.0)
```

The slope is $4 / 2 = 2$ and the intercept is $3 - 2 \cdot 1 = 1$. In Python these are `4 / 2` and `3 - 2.0 * 1`, and `/` always gives a float, so the output shows `2.0` and `1.0`.

## Where lines cross

Two questions come up often. Where does a line cross zero, and where do two lines meet?

```figure
{"type":"points","alt":"Two lines. One rises from (0, -4) through (2, 0) and (3, 2). The other falls from (0, 5) through (3, 2) to (5, 0). They meet at (3, 2). The rising line crosses zero at (2, 0).","caption":"The rising line is $y = 2x - 4$, the falling one is $y = -x + 5$.","xLabel":"x","yLabel":"y","x":[0,6],"y":[-6,6],"groups":[{"label":"crosses zero","points":[[2,0]]},{"label":"lines meet","points":[[3,2]],"on":true}],"lines":[{"points":[[0,-4],[5,6]],"label":"y = 2x - 4"},{"points":[[0,5],[5,0]],"label":"y = -x + 5"}]}
```

- **Crossing zero:** solve $\text{slope} \cdot x + \text{intercept} = 0$. This gives $x = -\frac{\text{intercept}}{\text{slope}}$. For $2x - 4$ that is $4 / 2 = 2$. A flat line (slope 0) never crosses zero, or lies on it entirely.
- **Meeting:** both lines have the same $y$, so $\text{slope}_1 \cdot x + \text{intercept}_1 = \text{slope}_2 \cdot x + \text{intercept}_2$. This gives $x = \frac{\text{intercept}_2 - \text{intercept}_1}{\text{slope}_1 - \text{slope}_2}$. Then put $x$ into either line to get $y$. Here: $x = \frac{5 - (-4)}{2 - (-1)} = 3$ and $y = 2 \cdot 3 - 4 = 2$.
- Lines with the **same slope** are parallel. They never meet, or they are the same line. Either way there is no single meeting point.

## Not every function is a line

The rule $f(x) = x^2$ gives 0, 1, 4, 9 for the inputs 0, 1, 2, 3. Look at the steps between neighbours: the rise is 1, then 3, then 5.

```figure
{"type":"points","alt":"A curve through (0, 0), (1, 1), (2, 4) and (3, 9). It is flat at the start and gets steeper and steeper.","caption":"Between the points, the slope is 1, then 3, then 5. A curve has no single slope: it changes along the way.","xLabel":"x","yLabel":"x * x","x":[0,4],"y":[0,10],"groups":[{"label":"pairs (x, x * x)","points":[[0,0],[1,1],[2,4],[3,9]]}],"lines":[{"points":[[0,0],[0.5,0.25],[1,1],[1.5,2.25],[2,4],[2.5,6.25],[3,9]],"on":true,"label":"x * x"}]}
```

For a straight line the slope is the same everywhere. For a curve it depends on where you look. Later you will use this to find the way down a hill step by step.

## See it yourself

Click **Explore step by step** to run the code line by line. The function `line` is the taxi rule. `rise / run` (the maths $\frac{\text{rise}}{\text{run}}$) between two of its points gives the slope, and `line(0)` gives the intercept.
