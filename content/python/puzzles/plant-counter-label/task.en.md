`labels(pots)` takes the growing bench in order as a string. Return only the labels newly applied to blank pots, in order.

- A pot marked `A` or `B` keeps its label. A blank pot (`.`) gets the label currently due.
- The first label due is A. After every pot, the label due becomes the opposite of the label actually on that pot, even if it was already marked.
- Empty input or a bench with no blanks gives an empty string.
