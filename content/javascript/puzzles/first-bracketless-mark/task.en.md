`seamIndex(text)` returns the index of the first bar with identical characters immediately to its left and right.

- The input contains only printable ASCII characters.
- A bar at either end cannot qualify. Another bar is an ordinary neighbor.
- Choose the leftmost match, counting from zero. Return -1 if there is none, including for empty text.
