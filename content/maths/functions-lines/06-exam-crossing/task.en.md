Write `crossing(slope, intercept)`. The line is $y = \text{slope} \cdot x + \text{intercept}$. Return the `x` where $y = 0$, as a float.

A flat line (slope 0) either never reaches 0 or is 0 everywhere, so there is no single answer: raise a `ValueError`.
