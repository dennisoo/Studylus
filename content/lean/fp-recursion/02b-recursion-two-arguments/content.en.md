## When a function has two things to take apart

So far every function took apart one value: a list, a number or a tree. Many useful functions get two such values: add two lists item by item, merge two sorted lists, take the first `n` items of a list. Here the design recipe from the last lesson still works. Only step 1 changes: you list the shapes of **both** arguments together.

## Lockstep: take both apart at once

Task: given two lists of numbers, add the items at the same position, and stop when one of the lists ends. `addPairs [1, 2, 3] [10, 20]` should be `[11, 22]`.

Each list is `[]` or `x :: xs`. Two lists give four combinations. Write them as a table and decide the answer for each:

| first list | second list | answer |
|---|---|---|
| `[]` | `[]` | `[]`, nothing to add |
| `[]` | `y :: ys` | `[]`, the first list ended |
| `x :: xs` | `[]` | `[]`, the second list ended |
| `x :: xs` | `y :: ys` | `(x + y) :: addPairs xs ys` |

Three rows have the same answer. A `_` stands for "anything", so they can share one arm. In code, the arms are written one after another and a `match` can take several values at once, separated by commas:

```lean
def addPairs : List Nat -> List Nat -> List Nat
  | x :: xs, y :: ys => (x + y) :: addPairs xs ys
  | _, _ => []

#eval addPairs [1, 2, 3] [10, 20, 30]
#eval addPairs [1, 2, 3] [10]
#eval addPairs [] [7, 8]
```

Output:

```text
[11, 22, 33]
[11]
[]
```

Lean tries the arms from top to bottom, and the **first arm that fits wins**. The order matters: `_, _` fits everything, so it must come last. The picture shows the two lists moving forward together, one cell per call:

```figure
{"type":"cells","alt":"Two lists of three numbers drawn above each other, with the sums below: 1 plus 10, 2 plus 20, 3 plus 30.","rows":[{"label":"first","items":[1,2,3]},{"label":"second","items":[10,20,30]},{"label":"result","items":[11,22,33],"on":[0,1,2]}],"caption":"Each call takes the first item of both lists and calls itself on the two rests."}
```

In the recursive call both arguments are smaller: `xs` is part of `x :: xs`, and `ys` is part of `y :: ys`. Lean sees that and needs no help.

## Decide step by step: only one list moves

For `merge`, two **sorted** lists become one sorted list. Only the smaller of the two first items can be the next item of the result, so only that list moves forward:

```lean
def merge : List Nat -> List Nat -> List Nat
  | [], ys => ys
  | xs, [] => xs
  | x :: xs, y :: ys =>
    if x <= y then x :: merge xs (y :: ys) else y :: merge (x :: xs) ys

#eval merge [1, 4, 6] [2, 3, 9]
#eval merge [] [5]
#eval merge [5] []
```

Output:

```text
[1, 2, 3, 4, 6, 9]
[5]
[5]
```

The table again: `[]` with anything gives that anything. Anything with `[]` gives the first list. The last arm is the only one where both lists have a first item, and there a comparison decides which list moves. Look at the recursive calls: in one the first list gets shorter and the second one stays as it is, in the other it is the other way round. Not each argument shrinks in each call, but in every call the two lists **together** get shorter, and Lean finds that by itself. You see `merge xs (y :: ys)` with the whole list `y :: ys` passed again: that is fine here, because `xs` is smaller.

```figure
{"type":"steps","alt":"Merging 1, 4 and 2, 3: the smaller first item is moved to the result each time, until one list is empty and the other is appended.","steps":[{"text":"merge [1, 4] [2, 3]","mark":"merge [1, 4] [2, 3]","note":"1 <= 2: take 1, the first list moves"},{"text":"1 :: merge [4] [2, 3]","mark":"merge [4] [2, 3]","note":"4 <= 2 is false: take 2, the second list moves"},{"text":"1 :: 2 :: merge [4] [3]","mark":"merge [4] [3]","note":"take 3"},{"text":"1 :: 2 :: 3 :: merge [4] []","mark":"merge [4] []","note":"the second list is empty: the answer is the first list"},{"text":"1 :: 2 :: 3 :: [4]"},{"text":"[1, 2, 3, 4]"}]}
```

## A number and a list together

A number can be one of the arguments. `firstN n xs` keeps the first `n` items of `xs`. There are two reasons to stop (the number is `0`, or the list is empty) and one case that continues:

```lean
def firstN : Nat -> List Nat -> List Nat
  | 0, _ => []
  | _, [] => []
  | n + 1, x :: xs => x :: firstN n xs

#eval firstN 2 [5, 6, 7]
#eval firstN 9 [5, 6, 7]
#eval firstN 0 [5, 6, 7]
```

Output:

```text
[5, 6]
[5, 6, 7]
[]
```

Both arguments shrink together: `n + 1` becomes `n` and `x :: xs` becomes `xs`. The last arm is the only one that needs both the number and the list to be non-empty. The first two arms say when to stop, and they are checked before it.

## Numbers need not be taken apart one step at a time

The patterns for `Nat` may look further than one step. `n + 2` means "at least two", with `n` two smaller. This is useful when the rule looks back two steps:

```lean
def isEven : Nat -> Bool
  | 0 => true
  | 1 => false
  | n + 2 => isEven n

#eval isEven 10
#eval isEven 7
#eval isEven 0
```

Output:

```text
true
false
true
```

Here two base cases (`0` and `1`) cover the numbers that are too small for the third arm. Lean checks that the three arms together cover every `Nat`.

## How to think: four questions

When you meet a new recursive task, ask yourself:

1. **What are the arguments, and which of them do I take apart?** Sometimes one, sometimes both. If the answer depends on the shape of two arguments, as in `addPairs` and `merge`, take both apart.
2. **What are the combinations of shapes, and what is the answer for each?** Write the table. The easy rows first: the ones where something is empty.
3. **In the other rows, which part do I trust?** Pretend the function already works for the smaller arguments, and say in words what it would give. For `merge xs (y :: ys)` the words are "the sorted merge of the rest of the first list with the whole second list".
4. **How do I fix up the answer?** The result type tells you the tool: a `Nat` is combined with `+` or `max`, a `List` gets an item in front with `::`, a `Bool` with `&&` or `if`, an `Option` is taken apart with a `match`.

A habit from other languages to drop: there is no counter variable and no list that you change. You do not "go through the list and remember something". Instead you say what the answer is for the whole list **in terms of** the answer for the rest. The rest is a smaller list, not a position.
