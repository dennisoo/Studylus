## Calls that have to wait

Take the sum of a list from the recursion topic and look at it once more:

```lean
def sumList : List Nat -> Nat
  | [] => 0
  | x :: xs => x + sumList xs

#eval sumList [4, 5, 6]
```

Output:

```text
15
```

To compute `sumList [4, 5, 6]`, Lean needs `sumList [5, 6]` first. It cannot add `4` yet, so the call for `[4, 5, 6]` **waits**. The call for `[5, 6]` waits for `[6]`, and that one for `[]`. Lean keeps waiting calls on a pile called the **call stack**: one entry for each call that is not finished. The newest call is on top.

```figure
{"type":"stack","alt":"The calls of sumList for the list 4, 5, 6 at their highest point. On top is sumList of the empty list, which returns 0. Below it three calls wait, each with an addition that is still to do.","caption":"Four entries at the same time. For a list of a million items there would be a million.","items":[{"text":"sumList []","note":"returns 0 at once","on":true},{"text":"sumList [6]","note":"waits: 6 + _ is still to do"},{"text":"sumList [5, 6]","note":"waits: 5 + _ is still to do"},{"text":"sumList [4, 5, 6]","note":"waits: 4 + _ is still to do"}]}
```

The stack is not endless. If too many calls wait, Lean stops with the message `deep recursion was detected`. Studylus shows it like this: "The recursion went too deep: too many calls were waiting for a result, so Lean stopped. No results are shown." How many calls fit depends on the computer, it is often some ten thousand. A list with a million items is far too long for `sumList`, although the function is correct. We do not put such a call into a code block here, because it would end the whole run and show nothing.

## The last thing the function does

The problem is the `4 +`. When the call for `[5, 6]` has its answer, there is still work to do with it. A call is a **tail call** when there is no work left: its result is the result of the whole function, unchanged. A function whose recursive calls are all tail calls is **tail recursive**.

Here are small examples. Each line shows only the part with the recursive call `f xs`:

| Code | Tail call? | Why |
|---|---|---|
| `1 + f xs` | no | the `1 +` is done after the call |
| `x :: f xs` | no | the `x ::` is done after the call |
| `f xs && b` | no | `f xs` has to be known before `&&` can decide |
| `b && f xs` | yes | if `b` is `false`, the answer is `false` at once, otherwise it is the answer of `f xs` |
| `if c then f xs else 0` | yes | the call is in a branch, nothing is done with its result |
| `match xs with ... => f t` | yes | same for each arm of a `match` |
| `f (acc + x) xs` | yes | the sum is worked out *before* the call, as an argument |
| `let r := f xs` followed by `r + 1` | no | `r + 1` is done after the call |

The rule in one sentence: look at the call and ask "what is done with the result?". If the answer is "nothing, it is simply returned", it is a tail call. The reference of Lean calls this position the tail position and lists the same places: the body of the function, the branches of a `match` or `if`, and the body of a `let`. (It does so on the page about partial fixpoints, which uses the same idea.) The `&&` rows follow from how `&&` works: `b && y` looks at `b` first and needs `y` only if `b` is `true`. The compiler treats it like `if b then y else false`, so `y` is in a branch.

## The accumulator version

The trick is to do the adding **before** the call, and to hand the result so far to the call as an extra argument. Such an argument is called an **accumulator**: it collects the answer while we walk through the list.

```lean
def sumAcc (acc : Nat) : List Nat -> Nat
  | [] => acc
  | x :: xs => sumAcc (acc + x) xs

#eval sumAcc 0 [4, 5, 6]
```

Output:

```text
15
```

When the list is empty, the whole answer is already in `acc`. Otherwise we add `x` to it and go on with the rest. This is how Lean rewrites the call:

```figure
{"type":"steps","alt":"The call sumAcc 0 with the list 4, 5, 6 is rewritten four times. In every step the sum so far grows by one item and the list gets shorter. Nothing is left waiting. At the end the empty list is reached and the answer 15 is the first argument.","steps":[{"text":"sumAcc 0 [4, 5, 6]","mark":"sumAcc 0 [4, 5, 6]","note":"acc = 0, x = 4: the new acc is 0 + 4"},{"text":"sumAcc 4 [5, 6]","mark":"sumAcc 4 [5, 6]","note":"acc = 4, x = 5"},{"text":"sumAcc 9 [6]","mark":"sumAcc 9 [6]","note":"acc = 9, x = 6"},{"text":"sumAcc 15 []","mark":"sumAcc 15 []","note":"the list is empty: the answer is acc"},{"text":"15"}],"caption":"No `+` is left over on the right. Every step has the same shape as the one before."}
```

Compare this with the earlier rewriting of `sumList`, where the right side grew with every step: `4 + (5 + (6 + sumList []))`. Here nothing grows. Lean sees that the call is the last thing the function does, so it does not keep the old call. It **reuses** it: the compiler turns such a call into a jump back to the start of the function, like a loop. The stack stays flat:

```figure
{"type":"stack","alt":"The stack of sumAcc for the list 4, 5, 6 has one single entry that is replaced in every step, instead of four entries on top of each other.","caption":"One entry, whether the list has three or a million items.","items":[{"text":"sumAcc 15 []","note":"the only call: the earlier calls were replaced, not kept","on":true}]}
```

And now the call that was too long for `sumList` works. The list `List.range 1000000` is `[0, 1, ..., 999999]`:

```lean
def sumAcc (acc : Nat) : List Nat -> Nat
  | [] => acc
  | x :: xs => sumAcc (acc + x) xs

#eval sumAcc 0 (List.range 1000000)
```

Output:

```text
499999500000
```

## What changed and what did not

- The number of steps is the same: one for each item. The accumulator does **not** make the function faster in this sense.
- What changes is the memory: the waiting calls are gone. A million items need as little stack as three.
- The answer is the same. Do not trade correctness for it: the next lesson shows how to find the accumulator version of a function so that it still gives the same answer.

A caution about a common misconception: "Recursion is always slow and dangerous, loops are better." A tail-recursive function *is* a loop, only written differently: the accumulator plays the part of the variable that a loop would change. Plain recursion that follows the shape of the data is fine for lists of moderate size, and it is often the clearest way to write the function. Use the accumulator when the input can be very large or when you need a guarantee.

## How to think about it

- Find the recursive call and ask: after it returns, is anything done with the result? A `+`, a `::`, a `++`, a `&&` with the call on the left are all signs of work that waits.
- To get rid of the work that waits, do it earlier and pass it on: as an argument of the call.
- When every recursive call is in tail position, the function is tail recursive.
- Tail recursion saves stack space, not steps.

## What to take away

- Calls that wait for a result use the call stack. Too many of them stop Lean with "deep recursion was detected".
- A tail call is a call whose result is returned unchanged. When a function calls **itself** in this way, Lean turns the call into a jump, so it needs no stack space. A tail call to a *different* function is not replaced.
- An accumulator is an extra argument that carries the result so far, so that the work is done before the recursive call.
- `b && f xs` is a tail call, `f xs && b` is not, and neither are `1 + f xs` or `x :: f xs`.
