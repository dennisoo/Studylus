Write `gradient(f, ws, h)` without NumPy, SciPy or other maths libraries. `f` takes a list of weights and returns a number (the error). `ws` is a list of weights (possibly empty), and `h` is a small positive number.

Return the list of partial slopes, one per weight, in the same order. For weight `i`, change only that weight: measure `f` with it moved to `ws[i] + h` and to `ws[i] - h`, keep the other weights, and use the central difference `(up - down) / (2 * h)`. In maths that is the partial slope $\frac{\partial f}{\partial w_i} \approx \frac{f(\dots, w_i + h, \dots) - f(\dots, w_i - h, \dots)}{2h}$. Round each slope to 3 places.

Do not change the list `ws`.
