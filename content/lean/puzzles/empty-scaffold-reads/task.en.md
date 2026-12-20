Use `scaffoldRead board points` to read each zero-based row and column pair. Return `Sum.inr` with the tile for a valid coordinate. Return `Sum.inl false` if its row does not exist, or `Sum.inl true` if its row exists but the column does not. Rows may have different lengths and an empty row still exists. Keep the order and duplicates from `points`.

The code below gives wrong results for some inputs. Find the bug and fix it.
