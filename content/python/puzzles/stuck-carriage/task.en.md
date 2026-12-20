`render_carriage(text)` takes a string containing ordinary characters, `'='`, and `'/'`. An ordinary character is copied. A `'/'` is copied and starts a fresh line. An `'='` writes another copy of the last character written on the current line. If the current line is empty, `'='` writes nothing. Return all written characters.

The code below gives wrong results for some inputs. Find the bug and fix it.
