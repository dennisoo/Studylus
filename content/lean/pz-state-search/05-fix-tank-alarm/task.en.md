`tankAlarm mark start changes` follows a gauge. It begins at the reading `start`, and each change is added to the current reading. There is no upper or lower bound.

Return `(finalReading, alarmCount)`. A step counts as one alarm when it starts strictly below `mark` and ends at `mark` or above.

- A step that starts exactly on the mark is not an alarm.
- The first reading alone is never an alarm.
- After falling below the mark, the gauge can cause another alarm.

The code below compiles, but it counts too many alarms. Fix it.
