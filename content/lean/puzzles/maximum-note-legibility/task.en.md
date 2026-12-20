`gapScore text first second` returns the best score from picking nonoverlapping exact occurrences of `first` or `second` in `text`. Each chosen occurrence earns its character length. Starting with the third pick, earn two extra points when the two most recent gaps have the same length. A gap counts the characters strictly between adjacent picks, so touching picks have a zero gap. Take picks left to right. Ignore empty marks. Picking nothing scores zero. The text has at most 14 characters.

The code below gives wrong results for some inputs. Find the bug and fix it.
