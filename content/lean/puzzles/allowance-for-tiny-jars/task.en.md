`jarAllowance capacity amounts` returns the total credited jars and total withheld jars, in that order. Treat each amount independently. Calculate how many full jars it fills. If exactly one unit remains, withhold all those jars; otherwise credit them. If capacity is zero, return `(0, 0)`.

The code below gives wrong results for some inputs. Find the bug and fix it.
