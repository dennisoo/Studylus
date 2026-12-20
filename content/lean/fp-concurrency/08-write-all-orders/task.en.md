You cannot test a race condition by running the program a few times. But for a small model you can try **every** order of the steps. This needs no tasks at all, only lists.

Two tasks, `a` and `b`, share one number. Each of them has its own memory for one number, which starts with `0`. There are two kinds of steps:

- `.read` copies the shared number into the task's own memory.
- `.write k` writes the task's own memory **plus `k`** into the shared number.

So "add 5" is the list `[.read, .write 5]`.

**Step 1.** `interleavings xs ys` is the list of all ways to mix two lists. Within each list, the order stays. If both lists have items, first come all mixes that start with the first item of `xs`, and then all mixes that start with the first item of `ys`. For an empty list there is exactly one mix.

For example `interleavings [1, 2] [3]` is `[[1, 2, 3], [1, 3, 2], [3, 1, 2]]`.

**Step 2.** `play start order` runs steps in the given order and gives the final shared number. `start` is the shared number at the beginning. Each step comes with the task it belongs to.

**Step 3.** `finals start xs ys` gives every final number that is possible if `a` runs the steps `xs` and `b` runs the steps `ys`. Each number is there once, the smallest first. `eraseDups` removes repetitions from a list, and `mergeSort` sorts it.

**Step 4.** `hasRace start xs ys` is `true` if the result depends on the order, that is if there is more than one possible final number.
