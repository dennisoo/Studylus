## How recursion works (before any syntax details)

Imagine stacking nested boxes to compute a number: to solve a problem of size `n`, you pause the current box, open a smaller box for `n - 1`, and wait for its answer. Only when the smallest box answers directly can each waiting box finish its own calculation in reverse order.

Every valid recursive process has two parts:

- **Base case:** the simplest input where the answer is known immediately without making another self-call.
- **Recursive step:** a call to the same function with a strictly smaller or simpler input moving toward the base case.

## Watching the call stack grow and unwind

Each time a function calls itself, the runtime pauses the caller at the call line and places a **new frame** on the **call stack**. Every frame keeps its own local parameters and variables, so `n` in the outer call is untouched by `n` in the inner call.

```python
def factorial(n):
    if n <= 1:
        return 1
    smaller = factorial(n - 1)
    return n * smaller


print(factorial(3))
```

Output:

```text
6
```

```figure
{"type":"stack","alt":"Three calls on the stack: factorial(1) on top returns 1, factorial(2) and factorial(3) below are waiting.","caption":"The stack at its highest point. From here it is worked off from top to bottom.","items":[{"text":"factorial(1)","note":"base case: returns 1","on":true},{"text":"factorial(2)","note":"waits, then returns 2 * 1 = 2"},{"text":"factorial(3)","note":"waits, then returns 3 * 2 = 6"}]}
```

## Why missing a base case fails

If there is no base case — or if the recursive step never gets closer to it — frames keep piling onto the stack until the runtime stops the program with a stack overflow (`RecursionError` in Python).
