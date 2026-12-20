`press(times, names)` gets submission minutes and matching lowercase English job letters. Return the letters printed, in order.

- There are at most 50,000 submissions. Minutes are nondecreasing integers from 0 to 10¹². Process ties in input order.
- A submission puts its letter on hold until two minutes later. Resubmitting an unprinted letter restarts its hold but keeps its original place.
- Each minute, process all submissions first. Then print at most one available letter: the one whose first still-unprinted submission came earliest.
- A printed letter can enter again as a new job. Finish all remaining jobs. Empty input gives an empty string.

The code below gives wrong results for some inputs. Find the bug and fix it.
