`lastValidRawSlot readings lower upper` takes a list of integer readings and two integer bounds. It returns the last valid index, starting at zero.

- A reading is valid if it is between `lower` and `upper`, inclusive, and is followed immediately by zero or is the last reading.
- Return `none` if no index fits, including when the list is empty or `lower` exceeds `upper`.

The code below gives wrong results for some inputs. Find the bug and fix it.
