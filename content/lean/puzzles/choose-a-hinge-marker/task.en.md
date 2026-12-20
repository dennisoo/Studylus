Give `hinge left right marks choices` two clearances, fixed marks and candidate hinge positions, all at most 1000. Return the first candidate with no marks in its clearance area.

- For candidate `x`, the blocked area runs from `x - left` through `x + right`, including both ends. The lower end cannot go below zero.
- Repeated marks do not change the result. Try candidates in their given order, even if repeated.
- With no marks, every candidate works. With no valid candidate return `none`.

The code below gives wrong results for some inputs. Find the bug and fix it.
