`cuts(strip)` takes a strip of numbered marks and returns the largest number of pieces you can cut under the joining rule.

- Each piece is a nonempty consecutive part of the strip. Use every mark exactly once and keep the original order.
- A piece has two measurements: its number of marks and its span (largest mark minus smallest mark). For every two neighboring pieces, exactly one measurement must match: their lengths or their spans, but not both.
- A strip has at most 50 integer marks. No cuts are required. Return zero for an empty strip.
