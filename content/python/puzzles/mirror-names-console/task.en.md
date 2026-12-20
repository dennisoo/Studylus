`plates(left, right, taps)` gets two nonempty rings of lowercase English initials (at most 200 each) and up to 1,000 button presses. Return the final two visible initials, left first.

- Each ring starts at its first initial, even when both match.
- `L` advances only the left ring; `R` advances only the right. Move forward to the next initial different from the other ring's visible initial. Wrap around as needed.
- Repeated initials occupy separate positions. If no different initial exists, do not move. No presses leave both rings as they started.
