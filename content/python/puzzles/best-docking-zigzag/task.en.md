`dock(heights)` takes the heights of docks in order. Return the largest number of docks you can visit on one trip starting at index zero.

- From index i, move forward by one position or by heights[i] positions. Land inside the list. You may stop anywhere.
- A landing must be higher or lower than the previous dock. After the first move, rises and falls must alternate. Count the starting dock.
- There are at most 180 docks, with integer heights from 1 to 9. Return zero for no docks.

The code below gives wrong results for some inputs. Find the bug and fix it.
