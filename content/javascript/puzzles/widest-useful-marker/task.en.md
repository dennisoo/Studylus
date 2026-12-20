`markerSide(levels, pivot, spans)` takes a row of levels, a marker index and allowed spans. Return the widest usable span, signed toward the higher side: negative for left, positive for right.

- A span reaches that many places on both sides of the marker. Both places must exist. One must be strictly higher than the marker level and the other strictly lower.
- Return 0 when no span works. Repeated spans have no extra effect.
- There are 1 to 200 integer levels between -100 and 100. The pivot is a valid zero-based index. There are 0 to 200 allowed spans, each an integer from 1 to 200.
