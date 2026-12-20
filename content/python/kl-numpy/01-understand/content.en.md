## Vectorized math and boolean masks

A NumPy `ndarray` stores homogeneous elements in contiguous memory. Arithmetic (`arr * 2 + 1`) and comparisons (`arr >= 20`) operate across every element at once without writing a Python `for` loop.

```python
import numpy as np

values = np.array([10, 20, 30, 40])
print(values.shape, (values * 2).tolist())
print(values[values >= 25].tolist())
```

Output:

```text
(4,) [20, 40, 60, 80]
[30, 40]
```

```figure
{"type":"cells","alt":"The comparison gives one True or False per value. Only the values with True are kept: 30 and 40.","rows":[{"label":"`values`","items":[10,20,30,40]},{"label":"`values >= 25`","items":["False","False","True","True"],"on":[2,3]},{"label":"`values[values >= 25]`","items":[30,40]}]}
```

## Slice views vs. `.copy()`

Unlike Python lists, basic NumPy slicing (`arr[1:3]`) returns a **view** sharing the underlying array buffer. Changing the view changes the original array too — call `.copy()` whenever you need an independent array.

```python
import numpy as np

base = np.array([1, 2, 3, 4])
view = base[1:3]
view[0] = 99
independent = base.copy()
independent[0] = -1
print(base.tolist(), independent.tolist())
```

Output:

```text
[1, 99, 3, 4] [-1, 99, 3, 4]
```
