A small theatre has three rows. The code gives you the types `Row` (name, number of seats, price of one seat) and `Booking` (row name, seat number, price), and the list `theatre` with the three rows. Seats are numbered from `1` up to the number of seats of the row.

A booking request arrives as text: a row name and a seat number, both as strings. The list `taken` holds the seats that are already sold, as pairs of row name and seat number.

Write three functions. All of them return an `Except String` value, and the `String` is the error text.

- `findRow name` looks the row up in `theatre`. If there is none, the error is `"unknown row: "` followed by the name.
- `readSeat text` reads the seat number with `String.toNat?`. If the text is not a number, the error is `"not a seat number: "` followed by the text.
- `book taken rowName seatText` combines the two and checks the request in exactly this order. The first check that fails gives the error, and later checks are not looked at.
  1. The row is known (`findRow`).
  2. The seat text is a number (`readSeat`).
  3. The seat exists in that row, so it is at least `1` and at most the number of seats of the row. If not, the error is `"no seat "`, the number, `" in row "` and the row name. For seat `0` in row `box` this is `"no seat 0 in row box"`.
  4. The seat is not taken: the pair of row name and seat number is not in `taken`. If it is, the error is `"seat "`, the number, `" in row "`, the row name and `" is taken"`.

If all checks pass, the result is a `Booking` with the row name, the seat number and the price of the row.

For example, `book [] "circle" "4"` is `Except.ok` of the booking `circle`, `4`, price `45`, and `book [] "balcony" "x"` is the error `"unknown row: balcony"`.
