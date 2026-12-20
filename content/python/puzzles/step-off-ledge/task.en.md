`land(rows)` returns the number of cells chosen by two stones. The rectangular board contains digits. Each cell starts with one stone.

- Each stone considers only the two cells diagonally below it, skipping missing cells. Only digits strictly larger than its starting digit are possible destinations.
- Choose the smallest possible destination digit. If both choices tie, or neither is possible, the stone makes no choice.
- All stones choose using the original board. A stone already sitting at a destination does not count as an arrival. No cells means zero.
