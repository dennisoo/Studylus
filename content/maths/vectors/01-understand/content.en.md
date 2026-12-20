## Walking with arrows

You walk 2 steps to the right and 1 step up. Draw this as an arrow from where you start to where you end.

```figure
{"type":"points","alt":"An arrow from the origin 0,0 to the point 2,1. It goes 2 steps right and 1 step up.","caption":"The vector `[2, 1]`: 2 steps right, 1 step up.","xLabel":"right","yLabel":"up","x":[0,4],"y":[0,3],"groups":[{"label":"tip","points":[[2,1]]}],"lines":[{"points":[[0,0],[2,0]],"dashed":true},{"points":[[2,0],[2,1]],"dashed":true},{"points":[[0,0],[2,1]],"label":"vector [2, 1]","on":true,"arrow":true}]}
```

This arrow is a **vector**. It has a direction and a length, but it does not care where it starts. Only the walk counts: 2 right, 1 up.

To use a vector in code, write the walk down as numbers. One number per direction, in a list:

```figure
{"type":"cells","alt":"The list 2, 1 written as two boxes. The first box means 2 steps right, the second means 1 step up.","caption":"The same vector as a list: one number per direction.","rows":[{"label":"v","items":[2,1],"above":["right","up"]}]}
```

A vector with 2 numbers lives on a flat page. With 3 numbers it lives in space. With 100 numbers you cannot draw it any more, but the rules stay the same. Everything below works for lists of any length.

In maths, a vector is written $v = (v_1, v_2, \dots, v_n)$. The small numbers count from 1, while Python counts from 0: $v_1$ is `v[0]`.

## Adding vectors

First walk `[3, 1]`, then walk `[1, 2]`. Where do you end? Put the arrows one after the other:

```figure
{"type":"points","alt":"Two arrows: first 3 right and 1 up from the origin, then 1 right and 2 up starting where the first one ends. A third arrow from the origin to 4,3 is the sum.","caption":"Put the arrows one after the other. The sum goes straight from the start to the end.","xLabel":"right","yLabel":"up","x":[0,5],"y":[0,4],"groups":[{"label":"end","points":[[4,3]]}],"lines":[{"points":[[0,0],[3,1]],"label":"u = [3, 1]","arrow":true},{"points":[[3,1],[4,3]],"label":"v = [1, 2]","arrow":true},{"points":[[0,0],[4,3]],"label":"u + v = [4, 3]","on":true,"arrow":true}]}
```

The sum is the one arrow from the start to the end. In numbers, you simply add **component by component**: the first numbers together, the second numbers together:

```math
u + v = (u_1 + v_1,\ u_2 + v_2,\ \dots,\ u_n + v_n)
```

For the arrows above, $(3, 1) + (1, 2) = (4, 3)$. In Python:

```python
u = [3, 1]
v = [1, 2]
added = [a + b for a, b in zip(u, v)]
print(added)
```

Output:

```text
[4, 3]
```

Do not write `u + v` here. For lists, `+` glues them together and gives `[3, 1, 1, 2]`, which is a list with four numbers and not the sum. `zip` hands out one pair of numbers at a time and stops at the shorter list, so both vectors must have the same length.

## Scaling a vector

Multiply every component by the same number $c$: $c \cdot v = (c\,v_1,\ c\,v_2,\ \dots,\ c\,v_n)$. The arrow gets longer or shorter. A negative number also turns it around.

```figure
{"type":"points","alt":"The arrow 2,1 and, in the same direction and twice as long, the arrow 4,2. The arrow -2,-1 points the opposite way.","caption":"Scaling stretches an arrow. A negative number also turns it around.","xLabel":"right","yLabel":"up","x":[-3,5],"y":[-3,3],"groups":[{"label":"tip of v","points":[[2,1]]}],"lines":[{"points":[[0,0],[4,2]],"label":"2 * v = [4, 2]","arrow":true},{"points":[[0,0],[2,1]],"label":"v = [2, 1]","on":true,"arrow":true},{"points":[[0,0],[-2,-1]],"label":"-1 * v = [-2, -1]","arrow":true}]}
```

```python
v = [2, 1]
print([2 * a for a in v])
print([-1 * a for a in v])
```

Output:

```text
[4, 2]
[-2, -1]
```

## How long is a vector?

The arrow `[3, 4]` and the two dashed sides form a right triangle. The long side is the length of the vector.

```figure
{"type":"points","alt":"The arrow 3,4 is the long side of a right triangle. The dashed sides are 3 to the right and 4 up.","caption":"The vector `[3, 4]` and its right triangle. The long side has length 5.","xLabel":"right","yLabel":"up","x":[0,5],"y":[0,5],"groups":[{"label":"tip","points":[[3,4]]}],"lines":[{"points":[[0,0],[3,0]],"dashed":true},{"points":[[3,0],[3,4]],"dashed":true},{"points":[[0,0],[3,4]],"label":"length 5","on":true,"arrow":true}]}
```

Pythagoras says: the long side squared equals the sum of the two short sides squared. Here $3^2 + 4^2 = 25$, and $\sqrt{25} = 5$. For any vector, the length is written $\lVert v \rVert$:

```math
\lVert v \rVert = \sqrt{v_1^2 + v_2^2 + \dots + v_n^2}
```

Python has this ready as `math.hypot`, which takes any number of values:

```python
import math

print(math.hypot(3, 4))
print(math.hypot(*[1, 2, 2]))
```

Output:

```text
5.0
3.0
```

The `*` in front of the list hands out its numbers as separate values. A length is never negative, and only the zero vector `[0, 0]` has length 0.

## The dot product

How much do two vectors point the same way? Multiply the components in pairs and add up the results. That is the **dot product**:

```math
a \cdot b = a_1 b_1 + a_2 b_2 + \dots + a_n b_n
```

```python
a = [2, 1]
b = [1, 2]
print(sum(x * y for x, y in zip(a, b)))
```

Output:

```text
4
```

The result is one single number, and its sign tells you about the angle between the arrows:

```figure
{"type":"points","alt":"The arrows 2,1 and 1,2 start at the origin and point in similar directions, less than a right angle apart.","caption":"$a \\cdot b = 2 \\cdot 1 + 1 \\cdot 2 = 4$. Positive: they point roughly the same way.","xLabel":"right","yLabel":"up","x":[-3,3],"y":[-3,3],"groups":[{"label":"tip of a","points":[[2,1]]}],"lines":[{"points":[[0,0],[2,1]],"label":"a = [2, 1]","on":true,"arrow":true},{"points":[[0,0],[1,2]],"label":"b = [1, 2]","arrow":true}]}
```

```figure
{"type":"points","alt":"The arrows 2,1 and -1,2 start at the origin and form a right angle.","caption":"$a \\cdot b = 2 \\cdot (-1) + 1 \\cdot 2 = 0$. Zero: a right angle.","xLabel":"right","yLabel":"up","x":[-3,3],"y":[-3,3],"groups":[{"label":"tip of a","points":[[2,1]]}],"lines":[{"points":[[0,0],[2,1]],"label":"a = [2, 1]","on":true,"arrow":true},{"points":[[0,0],[-1,2]],"label":"b = [-1, 2]","arrow":true}]}
```

```figure
{"type":"points","alt":"The arrows 2,1 and -1,-2 start at the origin and are more than a right angle apart.","caption":"$a \\cdot b = 2 \\cdot (-1) + 1 \\cdot (-2) = -4$. Negative: they point away from each other.","xLabel":"right","yLabel":"up","x":[-3,3],"y":[-3,3],"groups":[{"label":"tip of a","points":[[2,1]]}],"lines":[{"points":[[0,0],[2,1]],"label":"a = [2, 1]","on":true,"arrow":true},{"points":[[0,0],[-1,-2]],"label":"b = [-1, -2]","arrow":true}]}
```

- **Positive:** the arrows point in roughly the same direction (less than a right angle apart).
- **Zero:** they form a right angle, or one of them is the zero vector `[0, 0]`, which has no direction.
- **Negative:** they point away from each other (more than a right angle apart).

## See it yourself

Click **Explore step by step** and watch each line build one result. Then change `v` to `[-1, 2]` and look at the dot product.

## Plain lists and NumPy

NumPy arrays do all of this in one step: `np.array([3, 1]) + np.array([1, 2])` adds component by component, `2 * np.array([2, 1])` scales, and `np.dot(a, b)` is the dot product. The Keep Learning topic on NumPy shows how. Here you write the loops yourself with plain lists, so you see what happens inside.

Simplified: a vector here is a list of numbers, and the picture shows an arrow from the origin. The same maths also holds for arrows that start somewhere else.
