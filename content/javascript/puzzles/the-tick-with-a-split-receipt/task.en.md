`splitReceipts(receipts, first, second)` returns [firstCount,secondCount] for nonnegative integer receipts and two positive integer divisors. Ignore a receipt divisible by neither. If exactly one divisor fits, count the receipt there. If both fit, count it only where its quotient is smaller; tie goes to first. Count repeats as separate receipts. Values and divisors are at most 1,000,000, and there are at most 10,000 receipts.

The code below gives wrong results for some inputs. Find the bug and fix it.
