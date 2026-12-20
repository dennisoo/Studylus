`noteLeader(votes)` takes vote updates [label,change] and returns one leader per update. Each change is a nonzero integer; no count goes below zero. Labels with positive counts are eligible. The leader has the highest count. If the previous leader still ties for highest, keep it. Otherwise choose the tied label whose first update came earliest. Return null if no label has a positive count. Labels are nonempty strings. At the start every count is zero.

The code below gives wrong results for some inputs. Find the bug and fix it.
