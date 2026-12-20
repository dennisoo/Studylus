Give `maskLabel left right labels` two masks and candidate number labels. Return the first candidate matching both masks.

- The candidate, `left`, and `right` must have the same length. At each position, `none` accepts any number; `some n` requires exactly `n`.
- Empty masks match only an empty label. Repeated candidates stay in order.
- Return `none` if no label works, including when there are no candidates.
