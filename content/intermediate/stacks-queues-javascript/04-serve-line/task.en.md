Write `serveLine(events)` for a ticket counter. `events` is an array of strings in time order. A name means that this person joins the back of the line. `"next"` means that the person at the front is served and leaves.

If nobody is waiting, `"next"` does nothing. Return the names of the people who were served, in the order they were served.

For `["ana", "ben", "next", "cy", "next"]` the result is `["ana", "ben"]`.
