`cross(start, end, step)` gets two positions and a tick spacing. Return the signed number of ticks landed on or passed during the move.

- Ticks are the integer multiples of the spacing, including zero.
- Ignore the starting position. Count the destination if it is a tick.
- Moving upward gives a positive count; moving downward gives a negative count. No ticks, or no movement, gives zero.
- Positions are integers between −500 and 500. The spacing is an integer from 1 to 40.

The code below gives wrong results for some inputs. Find the bug and fix it.
