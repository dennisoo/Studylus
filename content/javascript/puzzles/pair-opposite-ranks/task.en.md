Given a list of integers, `rankPartners(values)` returns each entry’s partner as an index in the original list.

- Rank entries by increasing value, then by increasing original index. Pair the first rank with the last, the second with the next-to-last, and so on.
- Put each partner’s zero-based index at the entry’s original position. A middle entry with no partner gets −1. Empty input gives an empty list.
- There are at most 100 entries. Values are integers from −100 to 100.
