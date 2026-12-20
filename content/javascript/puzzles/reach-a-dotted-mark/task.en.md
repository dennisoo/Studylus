`stencilStrip(left, right, misses)` takes two stencils and a mismatch count. Return the first valid strip in alphabetical order, or "-" if none exists.

- A strip has the same length as the stencils, uses only 0 and 1, and never has two consecutive ones.
- Compared with each stencil separately, it must differ at exactly `misses` visible positions. A dot hides a position: it never counts as a difference.
- The stencils use 0, 1 and dots. Their common length is 0 to 10. The count is between zero and that length. The empty strip is valid for two empty stencils.

The code below gives wrong results for some inputs. Find the bug and fix it.
