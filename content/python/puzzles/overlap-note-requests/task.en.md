Given a lowercase string and space-separated nonempty lowercase tags, `bid(text, tags)` returns the highest possible score from marking tag occurrences in the text.

- Each tag scores its position in `tags`, starting at 1. For a repeated tag, use its last position.
- Mark any number of nonoverlapping occurrences. Two occurrences of the same tag may not touch. Different tags may touch.
- Unmarked characters are free. Only the score matters. Empty text, empty tags or no matches give zero.
- Text has at most 150 characters and there are at most 12 tags.
