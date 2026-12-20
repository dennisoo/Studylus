`rises(base, words)` returns the number of rises in shared prefix length between consecutive words, measured against `base`. Count a rise only if the next character in the current word differs from the next character in the preceding word, where each next character is taken immediately after its shared prefix. If that position is past a word's end, use the same missing marker for all such words. The first word cannot count.

The code below gives wrong results for some inputs. Find the bug and fix it.
