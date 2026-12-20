Given a string, `seam(text)` returns the index of the first slash that could move one position to make its two neighboring parts equal.

The text has at most 150 characters. Parts are the text between slashes or the ends of the string. Move only that slash by swapping it with one adjacent non-slash character. Either direction is allowed. Compare the resulting parts exactly. The input is not changed. Indices start at zero. Return -1 if no slash works, including when the text is empty.
