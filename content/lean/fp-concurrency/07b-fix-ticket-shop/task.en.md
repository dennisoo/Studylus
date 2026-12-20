A shop sells tickets. Several customers buy at the same time, each in their own task. `left` is a reference with the number of tickets that are left.

`sell pay left amount` should do this:

- If there are fewer than `amount` tickets left, the result is `false`. Nothing changes, and the customer does not pay.
- Otherwise the customer pays with the action `pay`, the number of tickets gets smaller by `amount`, and the result is `true`.
- If `pay` fails, the customer gets no tickets: the number of tickets is as if this customer had never been there, and the error of `pay` is thrown again.

With one customer at a time, the function works. With several customers, the shop sells more tickets than it has, and the number that is left is wrong.

Find out which steps can mix, and fix the function. It has to be right for **every** order of the steps. Another customer can buy tickets between a separate check and an update.

For this exercise, do not call `get` or `set` on the reference, even for a first check of the stock. Use `modifyGet` to check and reserve the tickets in one step.

Paying takes time. Think about **when** you have to take the tickets out of the shop: before or after paying?
