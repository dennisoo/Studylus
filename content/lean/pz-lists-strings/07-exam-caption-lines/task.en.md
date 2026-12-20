Write `captionLines width tokens`, which packs tokens into lines, in reading order.

- Skip empty strings. Keep every other token unchanged, including spaces inside it.
- Add a token to the current line if it fits, with exactly one new space before it. A line fits when it has at most `width` characters, counting the spaces.
- If it does not fit, finish the current line and start a new one with this token.
- Never split a token. A token longer than `width` gets a line of its own. With width zero, every token that is not empty gets its own line.

Return the list of lines. It contains no empty line.
