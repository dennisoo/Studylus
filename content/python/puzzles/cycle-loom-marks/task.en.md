`weave(jumps, turns)` returns the total printed by a loom in `turns` leaps (0 to 10¹²).

- The loom has 1 to 200 pegs in a ring, numbered from 1. Start at peg 1 with the printing face up.
- Before each leap, print the current peg number if the face is up. Nothing prints face down.
- Each peg has one signed integer in `jumps`, in peg order. Move that many pegs forward, or backward for a negative value.
- Each crossing between the last and first peg flips the face, including crossings during complete laps. With one peg, each unit of movement crosses the seam. Zero leaps print nothing.
