`duration_minutes(start, end)` gets two ISO texts like `"2026-05-01T20:00:00"` and returns the minutes between them as a whole number. Seconds that do not fill a minute are dropped. `end` is never before `start`.

For short trips the result is right, but for trips of more than a day it is much too small. Fix the function.
