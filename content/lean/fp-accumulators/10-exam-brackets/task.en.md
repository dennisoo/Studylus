Texts with brackets, such as program code or maths, are only correct if every bracket is closed by the right closing bracket, and brackets close in the opposite order in which they were opened. There are three kinds: `(` with `)`, `[` with `]` and `{` with `}`. All other characters are ignored, but they count for the positions. The text is given as a list of characters (`List Char`): the text `([])` is the list `['(', '[', ']', ')']`. Positions start at `0`.

The idea: while you walk through the characters, carry a **stack** of the brackets that are still open. A new opening bracket goes on the stack. A closing bracket must fit the one on top of the stack, and takes it off. The lists in the tests are long (up to 200000 characters), and the nesting can be 100000 levels deep, so every walk must be tail recursive and must not look at the length of the stack in every step.

The starter defines the type `Result`:

- `Result.ok d`: all brackets match, and `d` is the deepest level of nesting (how many brackets were open at the same time, at most).
- `Result.wrongCloser pos`: the first problem, going from left to right, is a closing bracket at position `pos` that does not fit: there is no open bracket, or the open bracket on top is of another kind.
- `Result.unclosed pos`: no closing bracket was wrong, but at the end some brackets are still open. `pos` is the position of the opening bracket that was opened **last** among them (the one on top of the stack).

**Step 1.** `closerOf c` is `some` of the closing bracket that belongs to the opening bracket `c`, and `none` for every other character. `isCloser c` is `true` for `)`, `]` and `}`, and `false` for every other character.

**Step 2.** `balanced cs` is `true` if all brackets match and none is left open. Keep the closing brackets that you still expect on the stack.

**Step 3.** `deepest cs` is `some d` if the brackets match (as in step 2), where `d` is the deepest level of nesting, and `none` if they do not. A text without brackets has depth `some 0`.

**Step 4.** `scan cs` gives the `Result` for the text.

For example `scan ['(', '[', ']', '{', '}', ')']` is `Result.ok 2`, `scan ['(', ']']` is `Result.wrongCloser 1` and `scan ['x', '(', 'a', '[']` is `Result.unclosed 3`.
