Write some functions that divide their work into tasks. The starter has `chunks size xs` from the lesson, which cuts a list into pieces, and a tree type.

**Step 1.** `mapTasks f xs` gives the same as `xs.map f`, but each `f x` is calculated in its own task. Start all tasks before you wait for the first one.

**Step 2.** `foldChunks size piece combine empty xs` cuts `xs` into pieces of the given size and calculates `piece` for each of them, with `mapTasks`. Then it combines the results from the left to the right, starting with `empty`. The order of the pieces has to stay. For example, with the pieces `p1`, `p2` and `p3`, the result is `combine (combine (combine empty p1) p2) p3`.

**Step 3.** With `foldChunks`:

- `countWhere size test xs` counts the items for which `test` is true.
- `joinWords size words` joins all words to one text, in their order. `String.join` joins a list of texts.

**Step 4.** `largest depth t` is the largest value in a tree, and `0` for a leaf. As long as `depth` is greater than `0`, the left part is calculated in a task, with the depth one smaller. The right part is calculated without a task, also with the depth one smaller. At depth `0` there are no more tasks, but the result is still right.

The tests check only the **results**, so a solution without any tasks can pass. Check your code too. Does `mapTasks` use `Task.spawn` for every item before the first `get`? Does `largest` spawn a task for the left subtree only when `depth` is greater than `0`?
