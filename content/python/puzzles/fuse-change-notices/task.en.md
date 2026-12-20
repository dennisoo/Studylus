`notices(readings)` gets a string of sensor readings. Return the new displayed levels, in order, only when the display changes.

- The display starts at `0`. Each reading is `0`, `1`, `2`, or `-` for no reading. Missing readings do nothing and do not break a pair.
- A lower reading changes the display immediately. A higher reading changes it only if the previous nonmissing reading was that same level.
- A repeated displayed level sends nothing. Empty input and no changes both give an empty string.
