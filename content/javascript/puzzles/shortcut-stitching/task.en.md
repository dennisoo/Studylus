`starSplices(label, strips)` takes a target label and a list of strips. Return the number of ordered pairs of different strip indices that can make the label.

- Set the first strip flush with the label's left end, the second flush with its right end. Both must fit inside the label and match every character they cover.
- The strips must overlap. Their shared part must contain exactly one star. Either strip may cover the whole label. Duplicate entries count separately.
- Labels and strips use lowercase English letters and stars. The label has length 0 to 40. There are 0 to 100 strips, each of length 1 to 40.
