`lens(line)` takes a line of badges. Return the fewest windows a reader needs to distinguish the first badge from every rival, even if any one window is covered.

- The input is empty or contains 1 to 7 badges separated by single spaces. Each badge is a lowercase ASCII word of the same length, 1 to 32. Duplicate badges are possible.
- A window shows one letter position on every badge. No two windows may be next to each other. Use the same positions for every comparison.
- If there are no rivals, return zero. If no reader works, return -1.
