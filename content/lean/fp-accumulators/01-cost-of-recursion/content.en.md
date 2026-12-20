## Two functions that do the same, one is much slower

Two ways to turn a list around can look equally good in the code, and one of them still does far more work than the other. To see this, we do not need a stopwatch. We **count the work** inside the function: how many times it builds a new list cell with `::`. A cell is one link of the chain.

Why `::`? In Lean a list is a chain of cells, and building a list means building cells. Building a cell is the unit of work that we count here. It is a simplification: a real computer also spends time on other things, but this count shows how the work grows with the size of the input, and that is the question of this lesson.

## `++` walks through its first list

Appending `xs ++ ys` has to build a new cell for every item of `xs`, because the last cell of `xs` has to point to `ys` instead of to the end. The items of `ys` are not touched: the new list shares them.

```figure
{"type":"steps","alt":"The list 1, 2 appended to the list 3 is rewritten in three steps. In each step one more item of the first list is moved in front of the rest, until the empty first list is used up and the result 1, 2, 3 remains.","steps":[{"text":"[1, 2] ++ [3]","mark":"[1, 2] ++ [3]","note":"1 cell is built: 1 :: _"},{"text":"1 :: ([2] ++ [3])","mark":"[2] ++ [3]","note":"1 more cell: 2 :: _"},{"text":"1 :: 2 :: ([] ++ [3])","mark":"[] ++ [3]","note":"the first list is empty, nothing is built, the rest is [3]"},{"text":"1 :: 2 :: [3]"}],"caption":"Two cells are built for the two items of the first list."}
```

Here is an append that counts. It returns a pair: the result list and the number of cells it had to build (`r.1` is the first part of a pair `r`, `r.2` the second):

```lean
def app : List Nat -> List Nat -> Prod (List Nat) Nat
  | [], ys => (ys, 0)
  | x :: xs, ys =>
    let r := app xs ys
    (x :: r.1, r.2 + 1)

#eval app [1, 2, 3] [9]
#eval (app [1, 2, 3, 4, 5] [9]).2
#eval (app [9] [1, 2, 3, 4, 5]).2
```

Output:

```text
([1, 2, 3, 9], 3)
5
1
```

The cost depends on the **first** list only. The second list can have a million items and the append is still just as cheap. A very common mistake of people who come from Python or JavaScript is to think that adding an item at the end of a list is cheap. In a Lean list it is not: `xs ++ [x]` walks through all of `xs`.

## The slow reverse

Here is the obvious way to reverse a list: reverse the rest, then put the first item at the end.

```lean
def app : List Nat -> List Nat -> Prod (List Nat) Nat
  | [], ys => (ys, 0)
  | x :: xs, ys =>
    let r := app xs ys
    (x :: r.1, r.2 + 1)

def rev : List Nat -> Prod (List Nat) Nat
  | [] => ([], 0)
  | x :: xs =>
    let r := rev xs
    let s := app r.1 [x]
    (s.1, r.2 + s.2)

#eval rev [1, 2, 3, 4]
#eval (rev (List.range 10)).2
#eval (rev (List.range 100)).2
#eval (rev (List.range 1000)).2
```

Output:

```text
([4, 3, 2, 1], 6)
45
4950
499500
```

`List.range n` is the list `[0, 1, ..., n - 1]`, so these lists have 10, 100 and 1000 items. The numbers do not grow in step with the list: 10 items cost 45, 100 items cost 4950, 1000 items cost 499500. Ten times as many items cost about a hundred times as much work.

The reason: the call for a list of `n` items first reverses the `n - 1` items of the rest and then appends one item to a list of `n - 1` items, which costs `n - 1` cells. Adding up over all the calls gives

`0 + 1 + 2 + ... + (n - 1)`, which is `n * (n - 1) / 2`.

```figure
{"type":"lines","alt":"Work against the length n of the list, for n from 1 to 10. The line for n rises slowly in a straight line to 10. The line for n times n minus 1 divided by 2 starts at 0 and rises faster and faster, to 45 at n equal to 10.","caption":"The straight line is the work of a function that touches each item once. The curve is the slow reverse.","xLabel":"length n of the list","yLabel":"cells built","lines":[{"label":"n","values":[1,2,3,4,5,6,7,8,9,10]},{"label":"n * (n - 1) / 2","values":[0,1,3,6,10,15,21,28,36,45],"on":true}]}
```

We say the work grows **linearly** when ten times the input means about ten times the work, and **quadratically** when ten times the input means about a hundred times the work (the work grows with the *square* of the size). A function that touches every item once is linear. A function that does a linear job for every item is quadratic. The slow reverse is quadratic. A quadratic function is fine for ten items and a disaster for a hundred thousand: that is about five billion cells.

## Two recursive calls at once: it explodes

The next function is the textbook example. A Fibonacci number is the sum of the two before it: `fib 0` is `0`, `fib 1` is `1`, and `fib (n + 2)` is `fib n + fib (n + 1)`. We count the calls of the function. A call for `n + 2` makes two calls:

```lean
def fibCalls : Nat -> Prod Nat Nat
  | 0 => (0, 1)
  | 1 => (1, 1)
  | n + 2 =>
    let a := fibCalls n
    let b := fibCalls (n + 1)
    (a.1 + b.1, a.2 + b.2 + 1)

#eval fibCalls 10
#eval (fibCalls 15).2
#eval (fibCalls 20).2
#eval (fibCalls 25).2
```

Output:

```text
(55, 177)
1973
21891
242785
```

The first line says that `fib 10` is `55` and that it took `177` calls. Every step of 5 in `n` multiplies the number of calls by about 11. Here are the calls for `fib 4`:

```figure
{"type":"tree","alt":"The calls of fib 4 as a tree. fib 4 calls fib 3 and fib 2. fib 3 calls fib 2 and fib 1. Each fib 2 calls fib 1 and fib 0. The calls for fib 2, fib 1 and fib 0 appear several times.","caption":"The same small problems are solved again and again: fib 2 twice, fib 1 three times.","trees":[{"title":"calls of fib n","root":["4",["3",["2#a","1#a","0#a"],"1#b"],["2#b","1#c","0#b"]],"on":["2#a","2#b"]}]}
```

The tree shows what goes wrong: `fib 2` is computed twice, and nobody remembers the first answer. The calls double with every few steps of `n`. We call such growth **exponential**. The work for `fib 50` this way would take longer than you want to wait, while a loop that adds 50 times would be instant. The next lessons show how to carry the answer along.

## Names for these growth rates

| Growth | Example | If the input gets 10 times bigger |
|---|---|---|
| linear | `xs ++ ys`, a sum over a list | about 10 times the work |
| quadratic | the slow reverse | about 100 times the work |
| exponential | `fib` with two calls | the work is multiplied again and again, soon out of reach |

People write this as **O(n)**, **O(n squared)**, and so on and read it as "the work grows like n". The letter O means we keep only the way the work grows and ignore the exact numbers. We use the plain words here.

## How to think about it

- Ask for every recursive function: how many times is the recursive call made, and how much work is there next to the call?
- One call per item and a constant amount of work next to it: linear.
- A linear job (`++`, `length`) next to the call: quadratic.
- Two calls on nearly the same input: exponential.
- Count on small inputs first, with a counting version like the ones above. The numbers tell you the shape.

## What to take away

- `xs ++ ys` costs as much as `xs` is long. It never walks through `ys`.
- Appending at the end in a loop makes a function quadratic: the slow reverse costs `n * (n - 1) / 2` cells.
- Two recursive calls that overlap make the work grow exponentially. The same small problem is solved again and again.
- You can see the growth by writing a counting version of the function and running it on a few sizes.
