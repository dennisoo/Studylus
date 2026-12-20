Given a pot size, its lifetime and tea orders, `teaPots(size, life, orders)` returns [pots brewed, cups discarded, cups left] just after the last order.

- Start empty. Each [time, cups] requests that many cups. Orders have nondecreasing integer times. Process ties in list order.
- Before serving, discard all tea brewed at least life minutes ago. Brew a full pot only when another cup is needed and the pot is empty.
- No orders gives three zeros. Size, life and cups are integers from 1 to 100. There are at most 200 orders. Times are 0–10,000.
