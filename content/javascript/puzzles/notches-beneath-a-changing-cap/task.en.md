`capNotches(limit, block, initial)` takes a tick count, block length, and starting notch capacity. For each tick t from 0 to limit-1, add the remainder when dividing t by its current capacity. Capacity is initial for the first block ticks and rises by one after each full block. Tick numbering never resets. Return the sum, zero for no ticks. Limit is an integer 0–1,000,000,000. Block and initial are integers 1–100,000. There are at most 50,000 blocks, including the final partial block.

The code below gives wrong results for some inputs. Find the bug and fix it.
