Use `stageHandoff left right rounds` to report both token counts after each round. Each round gives a left refill, a right refill, and a requested transfer. In even zero-based rounds, refill left, then try a left-to-right transfer, then refill right. In odd rounds, refill right, then try right-to-left, then refill left. A transfer succeeds only if the sender can supply the full amount and the receiver already has at least one token. Otherwise both counts stay unchanged until the final refill.

The code below gives wrong results for some inputs. Find the bug and fix it.
