`shelfSlots(shelf, first, second, slack)` takes a row of dots (empty spaces) and hashes (blocks), two positive widths, and nonnegative slack. Place both objects on consecutive dots with no overlap. Afterward at least slack consecutive dots must remain; slack zero needs no empty space. Return [firstStart,secondStart] with zero-based positions, smallest firstStart then smallest secondStart. Return an empty array if no placement works. Shelf length and all widths are at most 100.

The code below gives wrong results for some inputs. Find the bug and fix it.
