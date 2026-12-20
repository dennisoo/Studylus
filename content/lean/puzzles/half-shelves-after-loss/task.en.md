`newRows stock first normal total opened damaged` returns the fewest additional shelf rows needed to hold `stock`. Rows are used in order and numbered starting at one. Row one normally holds `first` units, and every later row holds `normal`. The damaged row now holds half of its own capacity, rounded down. Rows already opened remain available. Return `none` if even all rows are insufficient. The damaged row is between one and `total`, and `opened` is at most `total`. All inputs are at most 1,000.

The code below gives wrong results for some inputs. Find the bug and fix it.
