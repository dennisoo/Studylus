Given score changes and a target, `lastingLead(changes, target)` returns the first zero-based index from which the score stays above the target.

- Start at zero and apply each change. Check scores only after changes, including the change at the returned index.
- A score equal to the target is not above it. The score must stay above it through the last change.
- Return −1 if no such index exists, including for an empty list. There are at most 1,000 changes. Changes and target are integers from −1,000 to 1,000.
