`pin(base, edits)` returns a new list with numbered notes inserted into a list of integers.

- Each edit is a pair (position, note). Positions refer to the unchanged base, from zero through its length.
- Put notes before the item at that position, or at the end for the length. Keep notes at the same position in edit order.
- Keep all original items, duplicates and notes. With an empty base, all notes go at position zero. With no edits, return the original values.
