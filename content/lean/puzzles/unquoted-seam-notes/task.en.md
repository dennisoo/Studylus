Given a string, `seamAt text` returns the zero-based character index of the most central unquoted vertical bar.
- Each double quote switches between quoted and unquoted text. Begin unquoted. An unmatched quote hides the rest of the text.
- For each eligible bar, count all characters on either side, including quotes and other bars. Prefer the smallest difference between the two counts.
- On a tie, choose the earlier bar. Return `none` if there is no eligible bar. Count Unicode characters, not bytes.
