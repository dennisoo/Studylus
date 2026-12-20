Use `notchPositions(cycle, position, width, offsets)` to report [cycle, notch] for each signed offset. Apply every offset independently to the same starting cycle and notch. Notches run from zero through width minus one. Moving below notch zero enters the previous cycle; moving above the last enters the next. Cycle and each offset are integers from -1,000,000 to 1,000,000; width is an integer 1–1000, and position is a valid notch. There are at most 1000 offsets.

The code below gives wrong results for some inputs. Find the bug and fix it.
