Given tokens and links between them, `noteCuts tokens links groups cap` returns the lowest total cut cost inside `some`, or `none` if no division works.
- Divide all tokens, in order, into exactly groups nonempty blocks. A block's total character count must not exceed cap. Empty tokens still occupy positions.
- A cut costs one for each link with endpoints on opposite sides. Count repeated links separately. One link may cost at several cuts. Tied divisions have the same answer.
- There are at most 36 tokens. Each link gives two valid zero-based positions, smaller first. Empty input fits exactly zero blocks at cost zero.
