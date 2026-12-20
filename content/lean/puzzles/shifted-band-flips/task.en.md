`oneInBand a b low high radius` gets two signed readings, an allowed band, and a shift limit. Return the number of integer shifts that put exactly one reading inside the band.

Add the same shift to both readings. Shifts run from `-radius` to `radius`, including both ends. The band includes both ends too; `low ≤ high` and `radius ≤ 200`. Equal readings can never be separated.

The code below gives wrong results for some inputs. Find the bug and fix it.
