`leadChanges moves` takes up to 100 pairs of signed changes to two scores. Return the zero-based positions where the lead changes hands.

- Both scores start at zero. Add each pair to the scores before comparing them.
- A tie has no leader. Compare the current leader with the most recent earlier leader, ignoring all ties.
- The first leader is not a change. Return every change in order, or an empty list if there are none.
