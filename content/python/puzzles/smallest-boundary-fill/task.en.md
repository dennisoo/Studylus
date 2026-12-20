Given a mask and a space-separated string of allowed letter pairs, `fill(mask, links)` returns the alphabetically first valid filled text, or the empty string if none exists.

- A mask contains only a, b, c and question marks. Replace each question mark with a, b or c. Keep all other positions.
- Every adjacent pair, in its given order, must occur in `links`. Repeated pairs add no rule. A single letter needs no pair.
- Empty input mask gives empty text. The mask has at most 80 characters.
