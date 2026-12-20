`round_price_correction(correction)` takes a signed integer price correction. Work with its absolute value. Drop its last digit to obtain a whole amount. If the dropped digit is larger than the last digit of the whole amount, add one to the whole amount. Return the result with the original sign. A whole amount of zero has last digit zero. The absolute value of `correction` is at most 10^100.

The code below gives wrong results for some inputs. Find the bug and fix it.
