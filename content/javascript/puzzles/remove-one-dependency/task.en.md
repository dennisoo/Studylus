`withdrawNote(size, notes)` takes a shelf size and spacing notes. Return the first zero-based note index whose removal leaves exactly one possible shelf order, or -1.

- The shelf holds books numbered 0 through size minus one. Use each book once. Book 0 must be at the left end.
- A note [a, b, d] says the shelf indices of books a and b differ by exactly d, in either direction.
- Remove exactly one entry, even if the full list already works. Duplicate notes are separate entries.
- There are 2 to 6 books and 0 to 20 notes. Book numbers are valid and distinct within each note. Distances are integers from 1 through size minus one.
