Given clock commands, `clockCalls(log)` returns alarm IDs in firing order.

- Start at time 0 with no alarms. [0,0,t] sets the clock to t, even backwards. Fire pending alarms with deadlines at most t, earliest deadline first, then smaller ID. Remove each fired alarm.
- [1,id,d] replaces that ID's alarm with one due d units after the current time. [2,id,0] cancels it if present.
- Process at most 50,000 commands in order. All values are integers; IDs and clock settings are 0–1,000,000,000. Delays are 1–1,000,000,000. No commands or no firings gives an empty list. Do not fire alarms after the log ends.
