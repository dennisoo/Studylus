`batchEcho tickets` takes a list of ticket numbers and returns the first ticket repeated from the immediately preceding batch.

- Zero separates batches and is never a ticket. Consecutive zeros leave an empty batch between them.
- Read left to right. Return `some` with the first positive number that also occurred in the preceding batch. Repetition only within the current batch does not count.
- Return `none` if no ticket qualifies, including for an empty list.

The code below gives wrong results for some inputs. Find the bug and fix it.
