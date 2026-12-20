## A recipe, not a trick

In the last lesson the accumulator version of `sumList` appeared and it worked. You can find such a version for many functions with a fixed recipe, and you can check that it is right. The recipe has five steps. We use the sum of a list as the first example.

1. **Write a helper with one more argument**, the accumulator `acc`.
2. **Say in words what the helper returns in general.** This sentence is the most important step.
3. **Base case:** use the sentence for the empty list.
4. **Recursive case:** use the sentence for `x :: xs` and rewrite until the helper calls itself last.
5. **Start value:** call the helper so that the sentence gives the original function.

Step 2 for the sum: "`go acc xs` returns `acc` plus the sum of `xs`." Not just for `acc = 0`, but for **every** `acc`. That is the idea: the claim is about the general helper, and the start value only comes in at the end. A sentence like this, which stays true in every call, is called an **invariant**.

## Steps 3 and 4: work it out

For the empty list, the sentence says `go acc [] = acc + sum []`. The sum of nothing is `0`, so `go acc [] = acc`. That is the base case.

For `x :: xs` we rewrite the sentence until a call of `go` appears again on the right side. The `+` is moved from the right of the call to its argument:

```figure
{"type":"steps","alt":"The claim for the list x followed by xs is rewritten in four lines. acc plus the sum of x followed by xs equals acc plus x plus the sum of xs, which equals the sum of acc plus x and the sum of xs, which is go of acc plus x and xs by the claim.","steps":[{"text":"go acc (x :: xs)","mark":"go acc (x :: xs)","note":"by the sentence: acc plus the sum of the whole list"},{"text":"acc + sum (x :: xs)","mark":"sum (x :: xs)","note":"the sum of x :: xs is x + sum xs"},{"text":"acc + (x + sum xs)","mark":"acc + (x + sum xs)","note":"regroup the additions: (acc + x) + sum xs"},{"text":"(acc + x) + sum xs","mark":"(acc + x) + sum xs","note":"this is again the sentence, now for the accumulator acc + x"},{"text":"go (acc + x) xs"}],"caption":"Each line equals the one above. The last line is a call of go that is the last thing the function does."}
```

So the helper is

```lean
def go (acc : Nat) : List Nat -> Nat
  | [] => acc
  | x :: xs => go (acc + x) xs
```

Step 5: `sum xs` is `go 0 xs`, because `0 + sum xs` is `sum xs`.

## Check the sentence with `#eval`

A claim is cheap to test. Run it on a few examples, with a start value that is **not** `0`. Here `sumList` is the first version without an accumulator and `go` the helper. Both sides should agree:

```lean
def sumList : List Nat -> Nat
  | [] => 0
  | x :: xs => x + sumList xs

def go (acc : Nat) : List Nat -> Nat
  | [] => acc
  | x :: xs => go (acc + x) xs

#eval go 10 [1, 2, 3]
#eval 10 + sumList [1, 2, 3]
#eval go 10 [1, 2, 3] == 10 + sumList [1, 2, 3]
#eval go 7 [] == 7 + sumList []
```

Output:

```text
16
16
true
true
```

Two lines show `16`, and `==` says `true` for both claims. A test like this does not prove the sentence for every input, it only catches mistakes. If a claim fails, the sentence or the code is wrong, and now you know which example to look at.

## Local helper with `where`

The helper is only meant for the sum. Put it inside the definition, after the keyword `where`. The helper belongs to `sum` and can use its arguments:

```lean
def sum (xs : List Nat) : Nat :=
  go 0 xs
where
  go (acc : Nat) : List Nat -> Nat
    | [] => acc
    | x :: xs => go (acc + x) xs

#eval sum [4, 5, 6]
#eval sum []
```

Output:

```text
15
0
```

Inside `sum`, the helper is called `go`; from outside it is `sum.go`. The name `go` is a habit, you can call it anything.

## When the answer is a list: the order turns around

If the accumulator collects a list, the new item is put in front: `x :: acc`. That is the cheap place. So the list is built backwards. Look at how the accumulator grows when we walk through `[1, 2, 3]`:

```lean
def revOnto (acc : List Nat) : List Nat -> List Nat
  | [] => acc
  | x :: xs => revOnto (x :: acc) xs

#eval revOnto [] [1, 2, 3]
#eval revOnto [9, 8] [1, 2, 3]
#eval revOnto [9, 8] [1, 2, 3] == [1, 2, 3].reverse ++ [9, 8]
```

Output:

```text
[3, 2, 1]
[3, 2, 1, 9, 8]
true
```

```figure
{"type":"steps","alt":"The call revOnto with an empty accumulator and the list 1, 2, 3 is rewritten step by step. Each step moves the first item of the list to the front of the accumulator. The accumulator grows from the empty list to 1, then 2 and 1, then 3, 2 and 1, which is the answer.","steps":[{"text":"revOnto [] [1, 2, 3]","mark":"revOnto [] [1, 2, 3]","note":"1 goes in front of []"},{"text":"revOnto [1] [2, 3]","mark":"revOnto [1] [2, 3]","note":"2 goes in front of [1]"},{"text":"revOnto [2, 1] [3]","mark":"revOnto [2, 1] [3]","note":"3 goes in front of [2, 1]"},{"text":"revOnto [3, 2, 1] []","mark":"revOnto [3, 2, 1] []","note":"empty list: the answer is acc"},{"text":"[3, 2, 1]"}],"caption":"The first item is moved first, so it ends up at the back."}
```

The sentence for this helper is: "`revOnto acc xs` is the list `xs` reversed, followed by `acc`." With `acc = []` this is the reversed list. This is the **fast reverse**: one step for each item, where the slow reverse of lesson 1 needed `n * (n - 1) / 2`. The third `#eval` checks the sentence with the library function `List.reverse`, which turns a list around (`[1, 2, 3].reverse` is `[3, 2, 1]`).

What do you do if you want the **same order**? Two ways:

- Reverse the accumulator once at the end. One more pass over the list is still linear. `filter` for even numbers:

```lean
def evens (xs : List Nat) : List Nat :=
  go [] xs
where
  go (acc : List Nat) : List Nat -> List Nat
    | [] => acc.reverse
    | x :: xs => if x % 2 == 0 then go (x :: acc) xs else go acc xs

#eval evens [1, 2, 3, 4, 5, 6]
```

Output:

```text
[2, 4, 6]
```

- Or the reversed order is what you want, as in `revOnto`. Check what the task asks.

## `foldl` is this pattern

The function `List.foldl` is the accumulator pattern, written once for all:

```lean
#eval [1, 2, 3, 4].foldl (fun acc x => acc + x) 0
#eval [1, 2, 3].foldl (fun acc x => x :: acc) []
```

Output:

```text
10
[3, 2, 1]
```

`xs.foldl f start` walks from the left, passes the accumulator (the first argument of `f`) along, and starts with `start`. The first line is `sum`, the second is the fast reverse. The function `foldr` instead gives the answer `f x (answer for the rest)`: the call for the rest is not last, so the result waits, just like `sumList`. Lean's library functions such as `List.foldr` and `List.map` are replaced by loop versions when the code is compiled (the reference on lists says so), and in our test they handled a list of a million items. A function you write yourself with the same shape does **not** get this help.

## When not to use an accumulator

- **Small inputs.** If the list has a few dozen items, the plain version is just as good, and it is easier to read. Clear code first, speed when you need it.
- **The shape of the answer follows the data.** For a tree, the natural function calls itself on both sides. There is no single "last" call to turn into a loop (we see in the next lesson what you can do).
- **The accumulator makes the code harder to trust.** If you cannot say the sentence of step 2, do not write the helper. First write the plain function and use it as the reference for tests.
- **A library function already does it.** `List.foldl`, `List.map`, `List.filter`, `List.reverse` are good, tested, and often what you want.

## How to think about it

- Write the sentence first: "the helper returns `acc` combined with the answer for `xs`".
- A wrong start value is the usual mistake. `0` is right for `+`, `1` for `*`, `[]` for lists, the sentence tells you.
- The accumulator argument must change in the call, otherwise you do not make progress.
- For lists: new items go in front, so the order turns around.

## What to take away

- Recipe: helper with an extra argument, a sentence for what it returns in general, base case, recursive case, start value.
- The sentence holds for every start value of the accumulator, not only the one you use at the end. That is what makes the rewriting work.
- Check the sentence with `#eval` on examples that do not start from the neutral value.
- `foldl` is the accumulator pattern. Building lists with `x :: acc` turns the order around: reverse at the end, or keep the reversed order.
- Do not use an accumulator when the plain function is clearer and the input is small.
