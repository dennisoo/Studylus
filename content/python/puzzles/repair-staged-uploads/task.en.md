`notes(events)` takes a list of strings and returns the notes that remain, in order.

- `"["` starts a batch. You can open a batch inside another batch.
- `"]"` closes the latest open batch without removing notes. An outer batch can still remove these notes later.
- `"!"` closes the latest open batch and removes every note added since it opened.
- All other strings are notes, even empty or repeated strings.
- Ignore `"]"` or `"!"` when no batch is open. Keep notes from batches still open at the end. An empty list returns `[]`.

The code below gives wrong results for some inputs. Find the bug and fix it.
