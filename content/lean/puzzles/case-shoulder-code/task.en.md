Given a string and a zero-based character index, `shoulders text index` returns the code of the two characters beside that index.
- An ASCII uppercase letter has code 2. An ASCII lowercase letter has code 1. Every other character or missing neighbor has code 0.
- Return ten times the left code plus the right code. Do not count the character at the index.
- Count Unicode characters, not bytes. If the index itself is outside the string, return 0.
