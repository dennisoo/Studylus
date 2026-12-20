This `parseLines(lines)` function aborts on the first invalid JSON line instead of skipping malformed lines. Wrap parsing in `try / catch` so valid parsed values are returned.
