## A straight line between two groups

Four points have a label, -1 or 1. We look for a straight line with all -1 points on one side and all 1 points on the other. Training starts with some line, and this one is bad.

```figure
{"type":"points","alt":"Four points with labels. The two points with label -1 are at 1 and 3 and at 2 and 4, the two with label 1 at 3 and 1 and at 4 and 2. A dashed line runs from 0 and 3 to 3 and 0. Both points with label -1 lie on the upper right side of it, the same side as the points with label 1.","caption":"The start line. Both -1 points are on the wrong side.","xLabel":"feature 1","yLabel":"feature 2","x":[0,5],"y":[0,6],"groups":[{"label":"label -1","points":[[1,3],[2,4]]},{"label":"label 1","points":[[3,1],[4,2]]}],"lines":[{"points":[[0,3],[3,0]],"dashed":true,"label":"start"}]}
```

## How the line moves

Every line can be written with two weights and one number: `w1`, `w2` and `b`. For a point `(x1, x2)` we calculate the **score**:

`score = w1 * x1 + w2 * x2 + b`

The line is where the score is 0. On one side the score is positive, on the other it is negative. The model says 1 for a positive score and -1 for any other score.

Training follows one rule. Take the points one by one. A point is **right** when `label * score` is positive: label and score have the same sign. If it is not positive, the point is on the wrong side, or exactly on the line, and the line moves:

- `w1` grows by `label * x1`
- `w2` grows by `label * x2`
- `b` grows by `label`

This always helps the point that was just corrected, because its `label * score` grows by `x1 * x1 + x2 * x2 + 1`, which is at least 1. It can make other points worse, so we go through all points again, round after round. This rule is called the **perceptron** rule.

```figure
{"type":"points","alt":"The same four points with two lines: the dashed start line and a steep solid line from 1 and 0 to 3 and 6. The solid line has both points with label -1 on its upper left side and both points with label 1 on its lower right side.","caption":"After training, the line separates the groups. Every point is on the right side.","xLabel":"feature 1","yLabel":"feature 2","x":[0,5],"y":[0,6],"groups":[{"label":"label -1","points":[[1,3],[2,4]]},{"label":"label 1","points":[[3,1],[4,2]]}],"lines":[{"points":[[0,3],[3,0]],"dashed":true,"label":"before"},{"points":[[1,0],[3,6]],"on":true,"label":"after"}]}
```

## The same in Python

No library is needed for this. The loop below prints the weights after each correction and stops after a round without a correction.

```python
points = [(1, 3), (2, 4), (3, 1), (4, 2)]
labels = [-1, -1, 1, 1]
w1, w2, b = 1, 1, -3
for round_number in range(1, 4):
    corrections = 0
    for (x1, x2), label in zip(points, labels):
        score = w1 * x1 + w2 * x2 + b
        if label * score <= 0:
            w1, w2, b = w1 + label * x1, w2 + label * x2, b + label
            corrections += 1
            print("moved:", w1, w2, b)
    print("round", round_number, "corrections:", corrections)
    if corrections == 0:
        break
```

Output:

```text
moved: 0 -2 -4
moved: 3 -1 -3
round 1 corrections: 2
round 2 corrections: 0
```

The final line is `3 * x1 - x2 - 3 = 0`, that is `x2 = 3 * x1 - 3`. It passes through the points (1, 0) and (3, 6), which is the solid line in the picture.

## See the line move

This draws the points and the line at the start and after each round. Round 2 changes nothing, so its line lies on top of the line from round 1.

```python
import matplotlib.pyplot as plt

points = [(1, 3), (2, 4), (3, 1), (4, 2)]
labels = [-1, -1, 1, 1]
w1, w2, b = 1, 1, -3
history = [(w1, w2, b)]
for _ in range(2):
    for (x1, x2), label in zip(points, labels):
        if label * (w1 * x1 + w2 * x2 + b) <= 0:
            w1, w2, b = w1 + label * x1, w2 + label * x2, b + label
    history.append((w1, w2, b))

fig, ax = plt.subplots()
for label, marker in ((-1, "o"), (1, "s")):
    xs = [p[0] for p, tag in zip(points, labels) if tag == label]
    ys = [p[1] for p, tag in zip(points, labels) if tag == label]
    ax.scatter(xs, ys, marker=marker, label=f"label {label}")
line_x = [0, 5]
for number, (a1, a2, c) in enumerate(history):
    # solve a1 * x1 + a2 * x2 + c = 0 for x2, this needs a2 != 0
    line_y = [-(a1 * x + c) / a2 for x in line_x]
    ax.plot(line_x, line_y, label="start" if number == 0 else f"after round {number}")
ax.set_ylim(0, 6)
ax.set_xlabel("feature 1")
ax.set_ylabel("feature 2")
ax.legend()
plt.show()
```

## Regions of a trained model

In practice you do not write the loop yourself. You train a model from scikit-learn and let it colour the area that it assigns to each group. `DecisionBoundaryDisplay.from_estimator` evaluates the model on a grid of points and draws the result. It needs the points as a NumPy array (or a table), not as a plain list.

```python
import matplotlib.pyplot as plt
import numpy as np
from sklearn.inspection import DecisionBoundaryDisplay
from sklearn.linear_model import LogisticRegression

points = np.array([[1, 3], [2, 4], [3, 1], [4, 2], [1, 4], [4, 1]])
labels = [-1, -1, 1, 1, -1, 1]
model = LogisticRegression().fit(points, labels)

fig, ax = plt.subplots()
DecisionBoundaryDisplay.from_estimator(
    model, points, response_method="predict", alpha=0.3, ax=ax
)
ax.scatter(points[:, 0], points[:, 1], c=labels)
ax.set_xlabel("feature 1")
ax.set_ylabel("feature 2")
plt.show()
```

## When a straight line is not enough

```figure
{"type":"points","alt":"Four points at the corners of a square. The two points with label -1 are at the lower left and the upper right, the two points with label 1 are at the upper left and the lower right. No single straight line has both points of one label on one side and both of the other label on the other side.","caption":"Two groups on the diagonals of a square. No straight line can separate them.","xLabel":"feature 1","yLabel":"feature 2","x":[0,5],"y":[0,5],"groups":[{"label":"label -1","points":[[1,1],[4,4]]},{"label":"label 1","points":[[1,4],[4,1]]}]}
```

The perceptron only stops correcting when a straight line can separate the groups. Then it needs a limited number of corrections. For groups like the ones above it never stops: after every correction, at least one point is still on the wrong side. That is why the loop has a fixed number of rounds, and why the result after the last round is then not a good line.

The perceptron is a good way to see how a boundary moves, but in practice one uses `LogisticRegression`. It also draws a straight boundary, but it works when the groups overlap and it can say how sure it is. For groups that no straight line separates, other models are needed, for example k nearest neighbours from the previous lesson.
