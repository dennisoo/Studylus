`spots(size, jump, other, moves)` gets a ring size, a jump, a second starting mark and a move count. Return how many different marks both walkers visit, not necessarily at the same time.

- Marks are numbered from zero. The first walker starts at zero. Both walkers make the same signed jump each move, wrapping around the ring.
- Count starting marks too. Revisiting a mark does not count it twice.
- All inputs are integers. The size is 1 through 2000, the second starting mark is on the ring, the jump is −2000 through 2000, and moves is 0 through one billion.
