`mirrorEcho(board, r, c)` gets a nonempty rectangular grid of letters and dots, and a zero-based position containing a letter. Return a new grid. First reflect the position across the vertical center line. If that cell was a dot, copy the letter there and stop. Otherwise, reflect the reflected position across the horizontal center line. Copy the letter there only if that cell was a dot. Keep all other cells unchanged. Reflection in a center row or column may leave a coordinate unchanged.

The code below gives wrong results for some inputs. Find the bug and fix it.
