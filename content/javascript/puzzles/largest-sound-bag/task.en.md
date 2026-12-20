`voiceHeight(text)` returns the smallest height of a voice name spelling exactly the text, or -1 if impossible.

- The names `a` and `bb` have height zero.
- Join any two names by writing the left name, one letter, then the right name. The middle letter must be a when the two names have equal length, and b otherwise.
- The joined height is one plus the larger child height. Keep the smallest height if several constructions work.
- The input contains at most 36 letters, all a or b. The empty string is not a name.
