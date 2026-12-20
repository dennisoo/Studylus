## How far is it from one house to the other?

Your house is at the point (1, 1) on a map. A friend lives at (4, 5). How far apart are you?

```figure
{"type":"points","alt":"Two houses on a grid: A at (1, 1) and B at (4, 5). A solid line joins them directly. A dashed line goes 3 to the right from A to (4, 1) and then 4 up to B.","caption":"The direct line is the shortest way. The dashed way along the grid is longer: 3 + 4 = 7.","xLabel":"east","yLabel":"north","x":[0,6],"y":[0,6],"groups":[{"label":"A","points":[[1,1]]},{"label":"B","points":[[4,5]]}],"lines":[{"points":[[1,1],[4,5]],"on":true,"label":"straight: 5"},{"points":[[1,1],[4,1]],"dashed":true},{"points":[[4,1],[4,5]],"dashed":true}]}
```

The dashed way and the direct line form a right triangle. The two short sides are 3 and 4. Pythagoras says that the long side is $\sqrt{3^2 + 4^2} = \sqrt{25} = 5$. The sign $\sqrt{\phantom{x}}$ means the square root.

## Straight line: the Euclidean distance

The two short sides are the **difference** between the points, `[4 - 1, 5 - 1]`. That is a vector, and the distance is its length. This works for any number of coordinates: subtract, square each difference, add them up, take the square root. In maths, for two points $p$ and $q$ with coordinates $p_i$ and $q_i$:

```math
d(p, q) = \sqrt{\sum_i (p_i - q_i)^2}
```

The sign $\sum$ (sigma) means "add up the following term for every $i$", that is, for every coordinate.

```python
import math

p = [1, 1]
q = [4, 5]
differences = [b - a for a, b in zip(p, q)]
print(differences)
print(math.sqrt(sum(d * d for d in differences)))
```

Output:

```text
[3, 4]
5.0
```

Python has this built in. `math.dist` takes two points and returns the same number. It also works with 1, 3, or 100 coordinates, and raises a `ValueError` if the points do not have the same number of coordinates.

```python
import math

print(math.dist([1, 1], [4, 5]))
print(math.dist([0], [-3]))
print(math.dist([1, 2, 3], [3, 4, 4]))
```

Output:

```text
5.0
3.0
3.0
```

## City blocks: the Manhattan distance

In a city you cannot walk through houses. You walk along the streets: 3 blocks east and 4 blocks north make 7 blocks. This is the **Manhattan distance**: add up the sizes of the differences, ignoring their signs:

```math
\sum_i \lvert p_i - q_i \rvert
```

The bars $\lvert \cdot \rvert$ mean the absolute value, the number without its sign.

```python
p = [1, 1]
q = [4, 5]
print(sum(abs(b - a) for a, b in zip(p, q)))
```

Output:

```text
7
```

Without `abs`, a step to the left would count as negative and cancel a step to the right.

## Two rulers can disagree

From the point (1, 1), which of the two points is closer: `a` at (4, 4) or `b` at (6, 1)?

```figure
{"type":"points","alt":"A query point at (1, 1), point a at (4, 4) and point b at (6, 1). Dashed lines join the query to both points.","caption":"a is 3 right and 3 up. b is 5 to the right. With the straight line, a is closer. With city blocks, b is closer.","xLabel":"east","yLabel":"north","x":[0,7],"y":[0,6],"groups":[{"label":"query","points":[[1,1]]},{"label":"a","points":[[4,4]]},{"label":"b","points":[[6,1]]}],"lines":[{"points":[[1,1],[4,4]],"dashed":true,"label":"4.24 straight, 6 blocks"},{"points":[[1,1],[6,1]],"dashed":true,"label":"5 straight, 5 blocks"}]}
```

The straight line to `a` is $\sqrt{3^2 + 3^2} = \sqrt{18}$, about 4.24, shorter than 5. But `a` needs 3 + 3 = 6 blocks, and `b` only 5. Neither ruler is wrong. They answer different questions, so you pick the one that fits your problem. When you ask for the nearest neighbour, the answer can depend on this choice.

## Big units shout, small units whisper

A distance adds up differences of all coordinates, so a coordinate with big numbers dominates it. Take people described by age in years and income in euros per month:

```python
import math

new = [30, 3000]
older = [60, 3010]
similar_age = [31, 3400]
print(round(math.dist(new, older), 1))
print(round(math.dist(new, similar_age), 1))
```

Output:

```text
31.6
400.0
```

A person 30 years older, with almost the same income, counts as much closer than a person who is one year older but earns 400 more. The age hardly matters, only because its numbers are small. The usual cure is to bring all features to a comparable size first. That is called **scaling**, and you will do it in the machine learning path.

## Direction instead of distance: cosine similarity

Sometimes the size of a vector does not matter, only where it points. Think of two texts that use the same words in the same proportions, but one is ten times longer. Draw each as an arrow from the origin:

```figure
{"type":"points","alt":"Three arrows from the origin. u points to (2, 1). v points to (6, 3) in exactly the same direction but is three times as long. w points to (1, 3), steeper, with 45 degrees between u and w.","caption":"u and v have the same direction, so their angle is 0. The angle between u and w is 45 degrees.","xLabel":"x","yLabel":"y","x":[0,7],"y":[0,4],"groups":[{"label":"u","points":[[2,1]]},{"label":"v","points":[[6,3]]},{"label":"w","points":[[1,3]]}],"lines":[{"points":[[0,0],[6,3]],"arrow":true,"label":"v"},{"points":[[0,0],[2,1]],"arrow":true,"on":true,"label":"u"},{"points":[[0,0],[1,3]],"arrow":true,"label":"w"}]}
```

The distance between `u` and `v` is large. Their direction is identical. The **cosine similarity** measures the angle between two vectors. You get it from the dot product $u \cdot v$, divided by both lengths $\lVert u \rVert$ and $\lVert v \rVert$:

```math
\cos\theta = \frac{u \cdot v}{\lVert u \rVert \, \lVert v \rVert}
```

Here $\theta$ (theta) is the angle between the two arrows.

```python
import math

u = [2, 1]
v = [6, 3]
w = [1, 3]


def cosine(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    length_a = math.sqrt(sum(x * x for x in a))
    length_b = math.sqrt(sum(x * x for x in b))
    return dot / (length_a * length_b)


print(round(cosine(u, v), 4))
print(round(cosine(u, w), 4))
print(round(cosine([1, 2], [-2, 1]), 4))
print(round(cosine([1, 2], [-1, -2]), 4))
```

Output:

```text
1.0
0.7071
0.0
-1.0
```

- **1** means the same direction, whatever the lengths. **0** means a right angle. **-1** means opposite directions. The value is always between -1 and 1.
- A vector of length 0 has no direction, so the division by zero has no answer.
- The result of a float calculation can be a hair off, for example `0.9999999999999999`. That is why the code rounds.

## Similarity and distance

A **distance** is small when two things are alike, a **similarity** is large when they are alike. To turn one into the other you can flip it. For cosine, $1 - \cos\theta$ is called the cosine distance: 0 for the same direction, 2 for opposite directions.

## See it yourself

Click **Explore step by step** and watch how the differences, the sums, and the lengths build up. Then try other points.
