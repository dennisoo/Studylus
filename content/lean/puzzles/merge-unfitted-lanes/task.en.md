`creaseStrip weights creases` takes a strip of signed weights and an ordered list of fold positions. Return the final strip.

- Each position is a count of cells on the left of the fold in the current strip. If too large, use the whole strip as the left part.
- Lay the left part backwards over the right part, aligning their cells nearest the fold. Add overlapping weights and keep any unpaired cells.
- Read the result outwards from the fold, then apply the next fold. No folds leave the strip unchanged. An empty strip stays empty.
