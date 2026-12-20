Write `corridorRun last blocked commands`. The cells of a corridor are numbered from 0 to `last`, both included. The robot starts in cell 0 and faces right.

- `.turn` reverses its direction. The robot does not move.
- `.walk n` makes exactly `n` attempts to move one cell in the current direction.

An attempt is rejected if the next cell is outside the corridor or appears in `blocked`. The robot then stays where it is, keeps its direction, and the rejection is counted. The remaining attempts still take place.

Only the cell the robot wants to enter is checked, so it may start in cell 0 even if 0 is blocked. Repeated cells in `blocked`, or cells outside the corridor, change nothing.

Return `(position, facingRight, rejections)` after all commands.
