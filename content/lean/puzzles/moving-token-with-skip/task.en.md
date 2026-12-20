`skipWalk start traps moves` gets a starting position, trap positions and signed moves. Return the final position.

- Normally add the next move to the position. If the result is in `traps`, ignore exactly the following move.
- An ignored move cannot trigger another skip. A zero move is still a landing. The starting position alone does not trigger a trap.
- Repeated trap positions have no extra effect. With no moves return the start.
