`new_alarm_masks(masks)` takes one mask from 0 through 7 per tick. The bits 1, 2 and 4 indicate alarms that are ringing. A ring is new if its alarm was off on the preceding tick. All alarms start off. Return the new-ring mask for each tick, except that when alarms 1 and 2 both start on the same tick, suppress alarm 2 from that output. Suppressing it does not turn it off.

The code below gives wrong results for some inputs. Find the bug and fix it.
