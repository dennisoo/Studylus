`padRawWords words` returns one output word per original word. Leave the first word and every empty word unchanged. For each later nonempty word shorter than the preceding original word, add copies of its own first character on the left until the lengths match. Compare original lengths, not padded lengths.

The code below gives wrong results for some inputs. Find the bug and fix it.
