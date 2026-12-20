`accepted_lines(lines, width)` returns accepted nonempty lines with ordinary spaces removed from their ends. A line qualifies if its trimmed length reaches `width`, counting one extra character when the previous nonempty line started with a space. The current line's leading space can help only the next nonempty line, even if the current line was rejected. Empty or space-only lines neither qualify nor use or change the credit.

The code below gives wrong results for some inputs. Find the bug and fix it.
