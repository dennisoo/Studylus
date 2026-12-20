`readNote(text)` returns a field note with two escape pairs decoded.

- Read from left to right. A backslash followed by a tilde produces one space. Two backslashes produce one backslash.
- A backslash followed by any other character copies both characters. A final lone backslash is copied.
- Each pair uses both characters; do not read the second character again. Copy all other characters unchanged, including repeats. Empty text stays empty.
