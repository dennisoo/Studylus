`lastBeacon board budget` takes a possibly ragged board of fog costs and a budget. Return the number of diagonal cells visible from the top-left corner.

- Visit cell (0,0), then (1,1), and so on. There are at most 100 rows of up to 100 cells. A missing cell ends the line, even if a later row has its diagonal cell.
- Each visited cell costs its own value plus the value of the previous visited cell. For the first cell, use zero as the previous value.
- Stop before the first unaffordable cell. Exact payment is allowed. An empty board gives zero.

The code below gives wrong results for some inputs. Find the bug and fix it.
