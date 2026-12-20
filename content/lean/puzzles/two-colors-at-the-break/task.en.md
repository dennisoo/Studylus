`firstColorBreak text first second` returns the index of the first qualifying `|`. Its preceding field must contain the same positive number of `first` and `second` characters. Its following field must be nonempty. Fields are separated by `|`, and the two given characters are distinct and not pipes. Indices count characters from zero. Return `none` if no separator qualifies.

The code below gives wrong results for some inputs. Find the bug and fix it.
