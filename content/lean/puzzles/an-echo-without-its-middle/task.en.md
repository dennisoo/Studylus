`echoStarts text width mark` returns the starting indices of all matching windows in increasing order. A window is three consecutive blocks of exactly `width` characters each. The first and last blocks must agree. The middle block must contain `mark`. Windows may overlap. Indices count characters from zero. Return an empty list when `width` is zero or no window matches.

The code below gives wrong results for some inputs. Find the bug and fix it.
