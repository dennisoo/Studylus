`foldNotes(line)` gets a string of lowercase English letters and bars (|). Bars split fields, including empty fields. Read groups of three fields from the start without reusing any field. If the first and third fields of a full group begin with the same letter, join all three without bars. An empty field has no first letter. Keep every other field unchanged, including any final group of fewer than three. Join the resulting fields with bars and return that string.

The code below gives wrong results for some inputs. Find the bug and fix it.
