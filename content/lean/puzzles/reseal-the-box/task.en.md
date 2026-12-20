Use `boxSeal capacity events` to return the final amount and whether the box is sealed. Start open and empty. Code 0 adds the given positive amount only if open and the new amount fits. An accepted addition that fills the box exactly seals it. Code 1 removes up to the given amount only while open. Code 2 opens the box without changing its amount. Ignore other codes, and ignore additions of zero. Removals never seal the box.

The code below gives wrong results for some inputs. Find the bug and fix it.
