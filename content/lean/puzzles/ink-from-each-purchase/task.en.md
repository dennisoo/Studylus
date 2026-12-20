`purchaseTickets first second size` returns the ticket counts for two purchases, in order. Each purchase first earns one ticket per complete block of `size` units. A remainder qualifies for a bonus if it is strictly greater than half a block. At most one bonus ticket is awarded in total. If both purchases qualify, give it to the larger remainder; if they tie, give it to the first purchase. The block size is positive.

The code below gives wrong results for some inputs. Find the bug and fix it.
