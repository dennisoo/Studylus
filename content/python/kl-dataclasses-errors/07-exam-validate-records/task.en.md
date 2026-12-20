Write `validate_scores(lines)` where each string should look like `"name:score"`.

Keep only records where:
- There is exactly one `:` separating a non-empty `name` (after `.strip()`) and an integer `score`.
- `0 <= score <= 100`.

Return `[(name, score), ...]` in original order.
