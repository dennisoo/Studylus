Use `hookedLedge board` to find the longest segment in one row whose tiles all have the same height except for exactly one lower tile. The lower tile must be strictly inside the segment and have a tile of the ledge height directly below it. Return the zero-based row, starting column, and length. Break ties by smaller row then smaller column. Rows can have different lengths and are at most 20 tiles wide. Return `none` if no segment qualifies.

The code below gives wrong results for some inputs. Find the bug and fix it.
