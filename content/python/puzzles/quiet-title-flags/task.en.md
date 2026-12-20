Given a string, `flag(text)` inserts a bar after the first lone colon in each slash-separated part.

A colon is lone if neither original neighbor is a colon. An absent neighbor is not a colon. A slash starts a new part and stays in the output. If a lone colon already has a bar after it, still insert one. Leave all other characters unchanged, including empty parts and empty text.
