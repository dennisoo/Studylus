Write a checker that tries **every** order in which the steps of some threads can run. It finds race conditions and deadlocks in a small model. The types are in the starter:

- A `World` has the shared number and the names of the locks that are taken at the moment.
- A `Thread` has its own number and the steps it still has to do.
- An `Ending` is what can come out: a final shared number, or a deadlock.

**Step 1.** `stepThread world thread` does the next step of one thread. It gives the new world and the new thread (with the rest of the steps), or `none` if the thread cannot do a step.

| step | what it does |
|---|---|
| `read` | the own number becomes the shared number |
| `write k` | the shared number becomes the own number plus `k` |
| `lock name` | puts the name in **front** of `taken`. If the lock is already taken, by whomever, the thread cannot do the step |
| `unlock name` | removes the name from `taken` |

A thread without steps is finished and cannot do a step either.

**Step 2.** `moves world threads` is the list of all situations that are possible after **one** step of **one** thread. A situation is a world with the list of all threads. The order of the threads stays the same. First comes the move of the first thread, if it can do one, then the move of the second, and so on.

**Step 3.** `endings fuel world threads` gives all possible endings, each of them once, in the order in which they are found:

- If all threads are finished, the only ending is the shared number.
- If any thread is unfinished and `fuel` is `0`, return `[]` even if no thread can move.
- With fuel left and unfinished threads, no possible move means the only ending is `.deadlock`.
- Otherwise, collect the endings of each situation from `moves` in order, using one less unit of fuel for each step.

Match on `fuel` with the patterns `0` and `n + 1` so Lean can see that recursive calls on `n` use less fuel. `xs.eraseDups` keeps the first occurrence of each item in order.

**Step 4.** `explore start programs` runs one thread for each program. The shared number is `start`, no lock is taken, and all own numbers are `0`. Choose enough fuel for all steps.
