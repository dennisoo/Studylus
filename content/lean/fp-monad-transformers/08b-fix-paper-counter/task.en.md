A printer counts its sheets of paper. The state is the number of sheets that are left. Printing a page uses one sheet. If the page is empty, the printer jams **after** it has pulled the sheet in, so that sheet is used up as well.

The program should do this:

- `runPrinter job sheets` runs a job with a number of sheets. It gives the result or the error, **and** the number of sheets that are left, also after an error.
- `printPage text` fails with `"out of paper"` if there is no sheet left. Otherwise it uses one sheet. For an empty text, it then fails with `"jam"`.
- `printAll texts` prints all pages from the front and gives their number. It stops at the first error.
- `printSafely texts` prints what it can: a page that fails is skipped. The result is the number of pages that were printed.

The counter is wrong. After a jam, the used sheets are suddenly back: `runPrinter (printAll ["a", "b", ""]) 10` should be `(.error "jam", 7)`, but the program says that `10` sheets are left.

Find the reason and fix it. `printPage`, `printAll` and `printSafely` do the right steps in the right order. Look at the type of the monad: what happens to the state when a step fails? If you change that type, `runPrinter` has to change, too.
