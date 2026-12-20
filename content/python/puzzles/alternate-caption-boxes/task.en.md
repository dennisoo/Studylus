`min_caption_lines(text)` takes words separated by single spaces. Fit them into the fewest nonempty lines without splitting or reordering words. The first line holds three characters, the next holds five, and the limits alternate. A single space between words counts toward the limit. The word ! must be the last word on its line. Return -1 if a layout is impossible and zero if there are no words. There are at most 5,000 words.

The code below gives wrong results for some inputs. Find the bug and fix it.
