Given a number of slots and a list of strips, `turnedSlots(size, strips)` returns the zero-based slot numbers that finish face down, in increasing order.

- Slots start face up and stay in place. Each strip [left, right] flips every slot from left through right except a slot exactly halfway between the ends. If the midpoint lies between slots, flip them all.
- Repeated strips act again. Return an empty list when no slots finish face down.
- There are 0 to 500 slots and at most 500 strips. Endpoints are integers with 0 ≤ left ≤ right < size.
