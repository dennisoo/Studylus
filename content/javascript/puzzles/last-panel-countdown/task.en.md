Given a camera delay and a list of events, `timedPhotos(delay, events)` returns the scene number in each photo, in time order.

- Start with scene 0 and no timer. Each event is [time, value]. A value of −1 sets a timer for time + delay, replacing any pending timer. A nonnegative value changes the scene.
- A timer takes one photo, before any events at its due time. It also fires if due after the final event.
- Times are integers from 0 to 1000, in nondecreasing order. Process ties in list order. There are at most 200 events. Delay is 1–100; scene numbers are 0–99. Without timers return an empty list.
