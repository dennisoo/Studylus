`anchorLayouts(size, clues)` takes a row size and distance clues. Return the number of valid layouts modulo 1009.

- Each of the numbered sites, from 0 to size minus one, can hold one anchor or none. A clue [site, distance] gives the exact distance from that site to its nearest anchor. Equally near anchors are fine.
- Every clue must be true. Repeating one changes nothing. An empty layout fits only when there are no clues.
- The size is an integer from 0 to 80. There are 0 to 80 clues, with valid site indices and integer distances from 0 to size minus one.

The code below gives wrong results for some inputs. Find the bug and fix it.
