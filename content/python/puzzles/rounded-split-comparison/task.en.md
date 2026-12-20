`duos(rows)` gets a list of measured fractions. Return the number of unordered pairs of different positions that meet all three rules.

- Both fractions round to the same integer. Round to the nearest integer; an exact half goes toward positive infinity.
- One fraction is strictly below that integer and the other strictly above it.
- Their denominators as written must differ. Do not reduce them for this rule.

Each entry is a tuple (numerator, denominator). Numerators are integers from −1 billion to 1 billion; denominators are integers from 1 to 1 billion. There are at most 100,000 entries. Repeated entries count separately. An empty list gives zero.
