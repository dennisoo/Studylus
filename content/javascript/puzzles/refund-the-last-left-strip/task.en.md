`stripRefund(left, right, events)` takes two initial strip amounts and integer events. A positive event takes that amount from the strip currently on the left. Zero swaps the strips. -1 refunds the latest unrefunded deduction to the same physical strip, wherever it is now, and does nothing if no deduction remains. Each positive event is guaranteed affordable. Return the two final amounts in left-to-right order.

The code below gives wrong results for some inputs. Find the bug and fix it.
