Given order stations and a runner's visits, `receiptDrops(orders, visits)` returns the zero-based visit numbers when receipts are delivered.

- The runner starts empty. Station 0 is the desk. On visiting it, deliver a stamped receipt if carried. Then, if empty, take the next order's receipt. Orders stay in list order.
- Away from the desk, stamp the carried receipt only at its order's station. Extra stamps change nothing. Unstamped receipts stay with the runner, even at the desk.
- Stations are integers 1–9, except for desk visits. Each list has at most 200 entries. No deliveries gives an empty list.
