`rim(tags)` takes a list of tags. Return the smallest width that lets you tell every tag apart.

- Tags are lowercase ASCII strings of the same length, between 1 and 20 letters. There are at most 60 tags.
- A frame shows that many letters from each end, in order. Its two views may overlap. Two tags look the same only if both views agree.
- Return zero for fewer than two tags. Return -1 if even the full tags cannot be told apart.

The code below gives wrong results for some inputs. Find the bug and fix it.
