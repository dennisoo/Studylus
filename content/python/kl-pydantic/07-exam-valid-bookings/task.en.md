A room can be booked by the hour. Every booking is a dictionary with `start` and `end`, for example `{"start": 9, "end": 11}`.

A booking is valid if

- both fields exist and are whole numbers from `0` to `24`, both included. Texts that contain such a number, like `"9"`, count too, but must be converted to `int`,
- `end` is later than `start`.

Write `valid_bookings(rows)`. It gets a list of such dictionaries and returns a list with one tuple `(start, end)` for each **valid** booking, in the same order. Invalid bookings are skipped.
