Given a title and a marker, `edgeChecks title mark` counts mirrored pairs with the marker on just one side.
- Pair the first character with the last, the second with the next to last, and so on. Ignore the middle character of an odd-length title.
- Add one for each pair in which exactly one character equals the marker. Compare Unicode characters exactly.
- An empty or one-character title gives zero.
