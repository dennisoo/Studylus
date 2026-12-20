Write `cosine(u, v)` without NumPy or SciPy. It returns the cosine similarity of two vectors, rounded to 4 decimals:

```math
\cos\theta = \frac{u \cdot v}{\lVert u \rVert \, \lVert v \rVert}
```

That is the dot product of `u` and `v`, divided by the length of `u` times the length of `v`.

The result is 1.0 for the same direction, 0.0 for a right angle, and -1.0 for opposite directions, however long the vectors are.

`u` and `v` are lists of numbers with any number of coordinates. Raise a `ValueError` if they have a different number of coordinates, or if one of them has only zeros, because such a vector has no direction. Do not change the lists. Round only at the end.
