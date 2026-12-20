`freeStarts(names, fees)` takes stop names and fees for a circular tour. Return every zero-based start index with the lowest total fee, in increasing order.

- Start at any stop and visit every stop once, in forward order, wrapping at the end.
- The first visit to each name is free. Pay that stop's fee on every later visit to the same name. Two stops with the same name can have different fees.
- The names are lowercase English letters, one per stop. Both inputs have the same length, 0 to 200. Fees are integers from 0 to 100. Return an empty list for an empty tour.
