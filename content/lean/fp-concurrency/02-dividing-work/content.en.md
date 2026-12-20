## One result from many parts

In the last lesson there were several separate results. Now we want **one** result, for example the sum of a long list, and several workers should help. The plan has three steps:

1. **Split** the input into pieces.
2. Calculate a partial result for each piece, each in its own task.
3. **Combine** the partial results.

```lean
def chunks {α : Type} (size : Nat) (xs : List α) : List (List α) :=
  if size == 0 then [xs]
  else go xs.length xs
where
  go : Nat -> List α -> List (List α)
    | 0, _ => []
    | _, [] => []
    | fuel + 1, ys => ys.take size :: go fuel (ys.drop size)

def sumInChunks (size : Nat) (xs : List Nat) : Nat :=
  let tasks := (chunks size xs).map (fun piece => Task.spawn (fun _ => piece.sum))
  (tasks.map (fun task => task.get)).sum

#eval chunks 3 [1, 2, 3, 4, 5, 6, 7]
#eval sumInChunks 3 [1, 2, 3, 4, 5, 6, 7]
```

Output:

```text
[[1, 2, 3], [4, 5, 6], [7]]
28
```

(`go` has the length of the list as fuel. `drop size` makes the list shorter, but Lean does not see that by itself.)

```figure
{"type":"tree","alt":"The sum of eight numbers as a tree. The root is the total 36. It has two parts, 10 and 26. The part 10 comes from 3 and 7, the part 26 from 11 and 15.","trees":[{"title":"1 + 2 + 3 + 4 + 5 + 6 + 7 + 8","root":["36",["10","1+2","3+4"],["26","5+6","7+8"]],"on":["1+2","3+4","5+6","7+8"]}],"caption":"The four marked sums do not need each other and can run at the same time. The two sums above them have to wait, and the last one waits for both."}
```

## When is this allowed?

The list version of `sum` calculates `1 + (2 + (3 + ...))`. The version with pieces calculates `(1 + 2 + 3) + (4 + 5 + 6) + 7`. The brackets are different. The result is the same because `+` is **associative**: `(a + b) + c` is `a + (b + c)`.

- `+`, `*`, `max`, `&&` and `++` are associative. They can be split.
- `-` is not: `(10 - 3) - 2` is `5`, but `10 - (3 - 2)` is `9`. You cannot split a long subtraction like this.

`++` shows a second condition. `"ab" ++ "c"` and `"c" ++ "ab"` are different, so the parts have to be combined **in their order**. Our code does that: it goes through the list of tasks from the front. It does not matter which task is finished first.

## Trees split themselves

A binary tree already has two parts. The left part goes into a task, and the right part is done by the thread that is here anyway:

```lean
inductive Tree where
  | leaf
  | node (left : Tree) (value : Nat) (right : Tree)

def Tree.sum : Tree -> Nat
  | .leaf => 0
  | .node l v r => l.sum + v + r.sum

def treeSum : Nat -> Tree -> Nat
  | 0, t => t.sum
  | _ + 1, .leaf => 0
  | depth + 1, .node l v r =>
    let left := Task.spawn (fun _ => treeSum depth l)
    let right := treeSum depth r
    left.get + v + right

def sample : Tree := .node (.node .leaf 1 .leaf) 2 (.node .leaf 3 .leaf)

#eval treeSum 0 sample
#eval treeSum 2 sample
```

Output:

```text
6
6
```

The first argument is the **depth** down to which tasks are used. Below it, the plain `Tree.sum` takes over.

## Why not a task for everything?

Because a task is not free. Lean has to create it, hand it to a thread and collect the result. That takes much longer than one addition. A tree with a million nodes and a task for each of them spends nearly all its time on managing tasks.

The number of tasks doubles with every level. The depth `3` gives up to `7` tasks, the depth `10` up to `1023`. By default, Lean's thread pool has about as many workers as the computer has cores. So a few times that number of pieces is plenty, and each piece should be real work.

Two rules of thumb:

- Give `size` or `depth` as a parameter, and **measure** which value is good.
- If the whole job takes a few milliseconds, leave it as it is.

## What cannot get faster

Even with unlimited workers, some steps have to wait for others. Look at the tree of sums above: there are 7 additions (four below, two in the middle, one at the top). But the longest **chain** of additions that wait for each other has only 3. With enough workers, the sum takes as long as these 3.

For a subtraction from left to right, or a loop in which each round needs the result of the last one, the longest chain is the whole job. There, tasks do not help. You need another algorithm first.

## Misconceptions

- **"The fastest task decides the order of the results."** No. We ask the tasks in our order, and `get` waits.
- **"Splitting works for every fold."** Only if the combining function is associative, and if the parts stay in order.
- **"With eight cores it is eight times as fast."** The cost of the tasks, uneven pieces and the chain of waiting steps all take their share.

## What to take away

- Split, calculate the parts in tasks, combine in order. The combining function has to be associative.
- For trees: one side in a task, the other side here, and plain recursion below a certain depth.
- A task costs time. Use few, large pieces and measure.
- The longest chain of steps that wait for each other is the limit, no matter how many workers there are.
