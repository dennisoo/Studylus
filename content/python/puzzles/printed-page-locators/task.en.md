Given a space-separated string of references and a nonnegative page number, `loc(refs, page)` returns a list of line numbers on that page.

- An explicit reference has the form `p.n`; it sets the current page to `p` and names line `n`.
- A reference `.n` uses the last explicit page. Ignore it if no page has been set.
- Each number has 1 to 6 ASCII digits. Leading zeros do not matter. Keep order and repeated lines. Empty input or no match gives an empty list.

The code below gives wrong results for some inputs. Find the bug and fix it.
