`return_turn(size, moves)` gets a dial size and signed moves. Return the one-based move number of the first seam crossing opposite to the first crossing. Return 0 if none occurs, including for no moves.

- The dial has at least two positions numbered from 0. Start at 0. The seam lies between the last position and 0.
- A positive move goes forward, a negative move backward. Each move contains at most 1,000 unit steps. A zero move crosses nothing.
- Changing direction without crossing the seam does not count.
