`min_total_digits(readings)` takes up to 2,000 readings from 0 to 100,000. Choose a base from 2 through 12 for each reading. Reject a choice if the reading ends in digit zero in that base. A zero reading is written as one zero digit. The chosen bases must stay the same or rise except for exactly one decrease between adjacent readings. Return the fewest total digits among valid choices, or -1 if there are none.

The code below gives wrong results for some inputs. Find the bug and fix it.
