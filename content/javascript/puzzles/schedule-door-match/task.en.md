`handover(east, west, length)` takes two desk schedules and a booking length. Return [start, switch] for the earliest qualifying booking, or an empty list if there is none.

- Each schedule lists consecutive slots: 1 means open, 0 closed. Slot numbers start at zero. A booking uses exactly `length` consecutive slots without wrapping.
- Use east for at least one slot, then west for at least one. Each desk must be open while used. The switch is the first slot at west.
- A start qualifies only if exactly one switch works. Both strings have the same length, 0 to 100. Booking lengths are integers from 2 to 100.
