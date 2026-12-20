`tailFlags rows` returns one flag per row. Ignore ordinary spaces and examine the final two remaining characters. Set the flag to true if one is an ASCII digit and the other is an ASCII letter, in either order. The flag is false for shorter rows and for other combinations.

The code below gives wrong results for some inputs. Find the bug and fix it.
