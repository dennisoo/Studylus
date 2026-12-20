`assign_seats(commands, seat_count)` takes a command string and a seat count from zero to ten. Lowercase letters enqueue visitors. A question mark makes all currently waiting visitors eligible. A plus seats the first eligible visitor in the smallest free seat, if possible. A minus frees the occupied seat with the smallest number, if any. Visitors arriving after an inspection must wait for another one. Return a list of assigned visitor letters joined to their single-digit, zero-based seat numbers.

The code below gives wrong results for some inputs. Find the bug and fix it.
