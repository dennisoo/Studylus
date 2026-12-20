`ways(a, b)` takes two piles of integer labels. Return the number of ways to empty both piles without placing equal labels next to each other.

- At each turn take the first remaining label from either pile and add it to the output.
- Count choices of pile, not just the finished output. Different pile sequences count separately even if their labels look identical.
- Two empty piles have one way. Return zero if no legal sequence uses every label. Each pile has at most 18 labels; repeats and negative labels are allowed.

The code below gives wrong results for some inputs. Find the bug and fix it.
