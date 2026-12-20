`rubs(rows, ink)` returns one string of copied letters per row of a rectangular letter board. The ink is one letter.

- In each row, copy the letter just after every run of ink. A run is one or more adjacent copies of the ink. Copy nothing for a run ending at the row edge.
- Keep the order and any repeated copies. A row with nothing to copy gives an empty string. No rows give an empty list.
