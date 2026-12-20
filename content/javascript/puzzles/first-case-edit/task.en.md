`slashCaps(text)` returns a copy in which each slash requests one uppercase letter.

- After a slash, uppercase the first ASCII letter before the next slash or the end. Digits and punctuation do not use up the request.
- Another slash replaces any open request. Keep the slash and every other character unchanged.
- Text contains printable ASCII only. Empty text stays empty.
