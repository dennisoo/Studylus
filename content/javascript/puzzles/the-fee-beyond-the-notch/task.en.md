Use `creditBeyond(count, reserve, cap, rate)` to return the total credit for units numbered 1 through count. A unit earns rate credit only if its number is strictly greater than reserve and strictly less than cap. All other units earn zero. Inputs are integers from 0 to 1,000,000. The cap may be no greater than the reserve and then no units qualify.

The code below gives wrong results for some inputs. Find the bug and fix it.
