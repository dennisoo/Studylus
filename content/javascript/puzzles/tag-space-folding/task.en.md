`foldLabelSpaces(text)` returns the text with each run of ordinary spaces inside a closed double-quoted region replaced by one space.

- Pair quotes in order: first with second, third with fourth, and so on. There are no escapes or nested quotes.
- Keep the quotes. Preserve all spaces outside complete pairs, including after a final unpaired quote.
- Keep every other character unchanged, including tabs. Empty text stays empty.
