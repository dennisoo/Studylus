`needle(tick, width)` gets a signed tick and a band width. Return the number printed at that tick.

- Band zero covers ticks 0 through width minus one. Bands of the same width continue in both directions. The band immediately before zero is band −1.
- In every even-numbered band the numbers rise from 0 to width minus one. In odd bands they fall from width minus one to 0.
- The tick is an integer from −200 to 200. The width is an integer from 1 to 30.
