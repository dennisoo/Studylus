`ends(scores)` takes signed scores in a row and returns a weighted total. Take the leftmost score, then the rightmost, and keep alternating from the remaining row.

Multiply each score by its turn number, starting at one. Use each original position once, even when values repeat. An empty row gives zero.
