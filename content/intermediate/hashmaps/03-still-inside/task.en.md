A building logs a badge scan for every entry and exit. Write `still_inside(scans)`, where `scans` is a list of names in time order.

The first scan of a person means they enter, the next one means they leave, then they enter again, and so on. Return the names of the people who are still inside as a **sorted list**.

For `["ana", "ben", "ana"]` the result is `["ben"]`. For no scans the result is `[]`.
