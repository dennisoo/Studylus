`printed_pages(commands)` takes commands p, ! and +. A p adds one page to the current batch. As soon as a batch reaches three pages, print those pages and clear the batch. A plus prints the current partial batch and clears it. An exclamation mark discards the current partial batch without printing. Discard any remaining partial batch at the end. Return the number of pages printed.

The code below gives wrong results for some inputs. Find the bug and fix it.
