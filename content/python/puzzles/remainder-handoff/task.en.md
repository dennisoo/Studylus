`pack(total, box, strip)` gets an item count and two pack sizes. Return a tuple: (full boxes, full strips, loose items).

- First fill as many boxes as possible. You may then reopen at most one full box.
- Fill as many strips as possible from all items outside the boxes.
- Choose the result with fewer loose items. On a tie, keep the box closed.
- All inputs are integers. The total is 0 through 500; each size is 1 through 40.
