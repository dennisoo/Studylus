## Which way is downhill?

A model has numbers it can adjust, called **weights**. It also has an **error**: a number that says how wrong the model is right now. Learning means: change the weights so that the error gets smaller. But which way should a weight go, up or down?

The slope tells you. For a straight line you know the slope: how much `y` changes when `x` grows by 1. A curve such as $x^2$ (`x * x` in code) has a different slope at every point. Close to one point, though, a curve looks like a straight line, and the slope of that line is the slope of the curve there.

```figure
{"type":"points","alt":"The curve y = x * x as a U shape. At the point x = 1.5 a straight line touches the curve and rises with slope 3.","caption":"Close to one point, the curve looks like a straight line. The slope of that line (here 3) is the slope of the curve at this point.","xLabel":"x","yLabel":"x * x","x":[-3,3],"y":[-1,9],"groups":[{"label":"point at x = 1.5","points":[[1.5,2.25]],"on":true}],"lines":[{"label":"curve","points":[[-3.0,9.0],[-2.75,7.5625],[-2.5,6.25],[-2.25,5.0625],[-2.0,4.0],[-1.75,3.0625],[-1.5,2.25],[-1.25,1.5625],[-1.0,1.0],[-0.75,0.5625],[-0.5,0.25],[-0.25,0.0625],[0.0,0.0],[0.25,0.0625],[0.5,0.25],[0.75,0.5625],[1.0,1.0],[1.25,1.5625],[1.5,2.25],[1.75,3.0625],[2.0,4.0],[2.25,5.0625],[2.5,6.25],[2.75,7.5625],[3.0,9.0]]},{"label":"slope at the point","points":[[0.5,-0.75],[2.5,5.25]],"on":true}]}
```

If the slope is positive, the curve goes up to the right, so downhill is to the left. If it is negative, downhill is to the right. If it is 0, you are on a flat spot, such as the bottom of a valley.

## Measure the slope with code

You do not need a new formula. Take two points very close to `x`, one a little to the left and one a little to the right, and use the slope between them, as in the topic on functions and straight lines. The distance `h` is small, for example `0.001`. In maths:

```math
f'(x) \approx \frac{f(x + h) - f(x - h)}{2h}
```

Here $f'(x)$ (read "f prime of x") is the slope of the curve $f$ at the point $x$, and $\approx$ means "is about equal to". The code below does exactly this:

```python
def slope_at(f, x, h):
    return (f(x + h) - f(x - h)) / (2 * h)


def square(x):
    return x * x


print(round(slope_at(square, 1.5, 0.001), 3))
print(round(slope_at(square, -2, 0.001), 3))
print(round(slope_at(square, 0, 0.001), 3))
```

Output:

```text
3.0
-4.0
0.0
```

The slope of $x^2$ at 1.5 is 3, at -2 it is -4, and at the bottom, 0, it is 0. The two points are $x - h$ and $x + h$, so their distance is $2h$. This is called the **central difference**.

You could also use $x$ and $x + h$, the forward difference $\frac{f(x + h) - f(x)}{h}$. It works too, but it is less exact. The slope of $x^3$ at 2 is exactly 12:

```python
def forward(f, x, h):
    return (f(x + h) - f(x)) / h


def central(f, x, h):
    return (f(x + h) - f(x - h)) / (2 * h)


def cube(x):
    return x**3


for h in (0.1, 0.001):
    print(h, round(forward(cube, 2, h), 3), round(central(cube, 2, h), 3))
```

Output:

```text
0.1 12.61 12.01
0.001 12.006 12.0
```

Both get closer to 12 when `h` gets smaller, but the central difference is much closer for the same `h`. This is a numeric approximation, not the exact slope. A very small `h`, such as `1e-12`, is not better: the computer then subtracts two numbers that are almost equal and loses digits.

## Walk downhill

Now use the slope to improve a weight `w`. Take a simple error: $(w - 3)^2$ is 0 when `w` is 3 and larger everywhere else. Start at `w = 0` and take a small step against the slope:

```math
w \leftarrow w - \eta \cdot f'(w)
```

The arrow $\leftarrow$ means "is replaced by", $f$ is the error, and $f'(w)$ is its slope at the current $w$. The Greek letter $\eta$ (eta) is the **learning rate**, called `rate` in the code. It says how much of the slope you walk. Then measure the slope again and repeat.

```figure
{"type":"points","alt":"The curve (w - 3) squared as a U shape with its lowest point at w = 3. Four points lie on the left side of the curve, at w = 0, 1.2, 1.92 and 2.35. An arrow leads from each point to the next. The arrows get shorter near the bottom.","caption":"Each step goes downhill, against the slope. The steps get shorter, because the slope gets smaller near the bottom.","xLabel":"w","yLabel":"error (w - 3) ** 2","x":[-1,7],"y":[0,16],"groups":[{"label":"visited values of w","points":[[0.0,9.0],[1.2,3.24],[1.92,1.166],[2.352,0.42]],"on":true}],"lines":[{"label":"error","points":[[-1.0,16.0],[-0.5,12.25],[0.0,9.0],[0.5,6.25],[1.0,4.0],[1.5,2.25],[2.0,1.0],[2.5,0.25],[3.0,0.0],[3.5,0.25],[4.0,1.0],[4.5,2.25],[5.0,4.0],[5.5,6.25],[6.0,9.0],[6.5,12.25],[7.0,16.0]]},{"points":[[0.0,9.0],[1.2,3.24]],"on":true,"arrow":true},{"points":[[1.2,3.24],[1.92,1.166]],"on":true,"arrow":true},{"points":[[1.92,1.166],[2.352,0.42]],"on":true,"arrow":true}]}
```

```python
def slope_at(f, x, h):
    return (f(x + h) - f(x - h)) / (2 * h)


def error(w):
    return (w - 3) ** 2


w = 0.0
for _ in range(4):
    w = w - 0.2 * slope_at(error, w, 0.001)
    print(round(w, 3), round(error(w), 3))
```

Output:

```text
1.2 3.24
1.92 1.166
2.352 0.42
2.611 0.151
```

The error falls with every step and `w` moves towards 3. The steps get shorter on their own, because the slope gets smaller near the bottom. This method is called **gradient descent**.

## The learning rate

How big should the rate be? Look at the error over several steps for the same task:

```figure
{"type":"lines","alt":"The error over 7 steps for three learning rates. With 0.05 it falls slowly. With 0.3 it falls quickly towards 0. With 1.1 it grows larger with every step.","caption":"The same task with three learning rates. The rate 0.3 reaches the bottom fast, 0.05 is slow, and 1.1 overshoots further every time.","xLabel":"step (the first value is the start)","yLabel":"error","lines":[{"label":"rate 0.05","values":[9.0,7.29,5.9,4.78,3.87,3.14,2.54]},{"label":"rate 0.3","values":[9.0,1.44,0.23,0.04,0.01,0.0,0.0],"on":true},{"label":"rate 1.1","values":[9.0,12.96,18.66,26.87,38.7,55.73,80.24]}]}
```

- **Too small** (0.05): the error falls, but you need many steps.
- **Good** (0.3): the error is almost 0 after a few steps.
- **Too large** (1.1): every step jumps over the bottom and lands higher on the other side. The error grows and the weight runs away. This is called **diverging**.

There is no rule that fits every task. In practice you try a few rates and watch the error.

## Error of a model

Now a model: $y = w x$ with one weight. The data is `xs = [1, 2, 3]` and `ys = [2, 4, 6]`. For a weight `w` the model predicts $w x$. The error is the sum of the squared errors, the same measure as in the regression topic, with $x_i$ and $y_i$ the data points:

```math
E(w) = \sum_i (w x_i - y_i)^2
```

In code that is `sum((w * x - y) ** 2 ...)`. Its lowest point is at `w = 2`. The program does not know that, it only follows the slope:

```python
def slope_at(f, x, h):
    return (f(x + h) - f(x - h)) / (2 * h)


xs = [1, 2, 3]
ys = [2, 4, 6]


def error(w):
    return sum((w * x - y) ** 2 for x, y in zip(xs, ys))


w = 0.0
for _ in range(30):
    w = w - 0.01 * slope_at(error, w, 0.001)
print(round(w, 3))
```

Output:

```text
2.0
```

This is how a model is trained: the error is a function of the weights, and the weights walk downhill. A mean instead of a sum, $\frac{1}{n}\sum_i (w x_i - y_i)^2$ with $n$ points, has the same lowest point, but needs a different rate, because the slopes are smaller.

## Several weights

Most models have more than one weight. The error $E$ is then a function of all of them, and each weight has its own slope. To get the slope for `w1`, change only `w1` a little and keep `w2` where it is. This is called a **partial slope**, in maths the **partial derivative**, written $\frac{\partial E}{\partial w_1}$. The curly $\partial$ is read "partial": it says that only $w_1$ changes and the other weights stay fixed. The list of all partial slopes is the **gradient**:

```math
\nabla E = \left( \frac{\partial E}{\partial w_1}, \frac{\partial E}{\partial w_2} \right)
```

The sign $\nabla$ is read "nabla" or "del". The gradient points uphill, so each weight steps against its own slope: $w_1 \leftarrow w_1 - \eta \cdot \frac{\partial E}{\partial w_1}$, and the same for $w_2$.

```figure
{"type":"cells","alt":"Two weights and their slopes. Weight 1 is 0 with slope -6. Weight 2 is 0 with slope 2. The gradient is the pair of slopes, minus 6 and 2.","caption":"One slope per weight. Together the list of slopes is the gradient.","rows":[{"label":"weights","items":[0,0],"above":["w1","w2"]},{"label":"slopes","items":[-6,2],"on":[0,1]}]}
```

```python
def slope_at(f, x, h):
    return (f(x + h) - f(x - h)) / (2 * h)


def error(w1, w2):
    return (w1 - 3) ** 2 + (w2 + 1) ** 2


w1, w2 = 0.0, 0.0
slope1 = slope_at(lambda a: error(a, w2), w1, 0.001)
slope2 = slope_at(lambda b: error(w1, b), w2, 0.001)
print(round(slope1, 3), round(slope2, 3))
w1 = w1 - 0.2 * slope1
w2 = w2 - 0.2 * slope2
print(round(w1, 3), round(w2, 3))
```

Output:

```text
-6.0 2.0
1.2 -0.4
```

Both slopes are measured first, then both weights move. Each weight goes towards its own best value, 3 and -1.

## What libraries do

Measuring a slope with two function calls per weight is fine for learning, but slow and slightly inexact. Libraries compute the slopes exactly and for you. For example, scikit-learn trains some models with gradient descent (see its page on stochastic gradient descent), and deep learning libraries find the slope of the error for millions of weights automatically. The idea stays the same: measure the slope of the error for every weight, and step a little downhill.

This is also close to the perceptron in the classification topic, which nudges its weights after a mistake. Gradient descent nudges them in proportion to the slope of the error instead.

## Simplified

This topic does not define slopes through limits. It also only looks at smooth error curves with one valley. With several valleys, the walk can end in a valley that is not the lowest one.
