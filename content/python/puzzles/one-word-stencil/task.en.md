`shift(stencil)` takes a stencil and returns the smallest positive shift where two copies produce exactly one disputed mark and at least one confirmed mark.

- The stencil has 0 to 120 cells. A lowercase ASCII letter is a mark; a dot is a hole. Slide the second copy right by a whole number of cells without wrapping.
- Only cells with a mark from both copies count. Different letters dispute a mark; equal letters confirm a mark.
- Return -1 if no shift satisfies both requirements.
