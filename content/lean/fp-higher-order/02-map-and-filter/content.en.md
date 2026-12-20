## Two functions that look the same

From the recursion topic you know how to walk through a list. Here are two functions that do it:

```lean
def doubleAll : List Nat -> List Nat
  | [] => []
  | x :: xs => (x * 2) :: doubleAll xs

def incAll : List Nat -> List Nat
  | [] => []
  | x :: xs => (x + 1) :: incAll xs

#eval doubleAll [1, 2, 3]
#eval incAll [1, 2, 3]
```

Output:

```text
[2, 4, 6]
[2, 3, 4]
```

Put the two side by side. They are the same, except for one small piece: what happens to each element. `x * 2` in one, `x + 1` in the other. Everything else is the same walk through the list.

## Pull the difference out: `map`

When two functions differ in one piece, make that piece a parameter. The piece is a function from element to new element, so the parameter has a function type:

```lean
def myMap {α β : Type} (f : α -> β) : List α -> List β
  | [] => []
  | x :: xs => f x :: myMap f xs

#eval myMap (fun x => x * 2) [1, 2, 3]
#eval myMap (fun x => x + 1) [1, 2, 3]
#eval myMap (fun x => x % 2 == 0) [1, 2, 3]
```

Output:

```text
[2, 4, 6]
[2, 3, 4]
[false, true, false]
```

`α` and `β` are only names for "some type". The curly braces mean that Lean works them out from the arguments, so you never write them in a call. `myMap` can change the type of the elements: the third call turns numbers into `Bool`s.

`doubleAll` is now `myMap (fun x => x * 2)`. The picture shows what `map` does: every element goes through `f` on its own, and the shape of the list stays the same.

```figure
{"type":"cells","alt":"map applies a function to every element: the list 1, 2, 3 becomes 2, 4, 6 and keeps its length.","rows":[{"label":"xs","items":[1,2,3]},{"label":"xs.map (fun x => x * 2)","items":[2,4,6],"on":[0,1,2],"note":"each element goes through the function on its own"}]}
```

## The same for `filter`

Two more functions that differ in one piece:

```lean
def keepEven : List Nat -> List Nat
  | [] => []
  | x :: xs => if x % 2 == 0 then x :: keepEven xs else keepEven xs

def keepBig : List Nat -> List Nat
  | [] => []
  | x :: xs => if x > 10 then x :: keepBig xs else keepBig xs

#eval keepEven [1, 2, 3, 4]
#eval keepBig [5, 15, 10, 20]
```

Output:

```text
[2, 4]
[15, 20]
```

The only difference is the test in the `if`. A test that answers yes or no for one element has the type `α -> Bool`. Such a function is called a **predicate**. Make it a parameter:

```lean
def myFilter {α : Type} (p : α -> Bool) : List α -> List α
  | [] => []
  | x :: xs => if p x then x :: myFilter p xs else myFilter p xs

#eval myFilter (fun x => x % 2 == 0) [1, 2, 3, 4]
#eval myFilter (fun x => x > 10) [5, 15, 10, 20]
```

Output:

```text
[2, 4]
[15, 20]
```

```figure
{"type":"cells","alt":"filter keeps the elements for which the predicate says yes: from 1 to 6 only 2, 4 and 6 remain.","rows":[{"label":"xs","items":[1,2,3,4,5,6],"on":[1,3,5],"note":"yes for the even numbers"},{"label":"xs.filter (fun x => x % 2 == 0)","items":[2,4,6],"note":"the kept elements, in the same order"}]}
```

`filter` never changes an element. It only decides which ones stay, so the result has the same type of elements and is never longer.

## The library versions

You do not have to write these yourself every time. Lean has them for lists as `List.map` and `List.filter`. They do exactly what `myMap` and `myFilter` do. The function comes first, the list second:

```lean
#eval List.map (fun x => x * 2) [1, 2, 3]
#eval List.filter (fun x => x % 2 == 0) [1, 2, 3, 4]
```

Output:

```text
[2, 4, 6]
[2, 4]
```

Because the list has the type `List Nat`, you can also use the dot notation you know from structures: `xs.map f` means `List.map f xs`.

```lean
def numbers : List Nat := [1, 2, 3, 4, 5, 6]

#eval numbers.map (· * 2)
#eval numbers.filter (· > 3)
```

Output:

```text
[2, 4, 6, 8, 10, 12]
[4, 5, 6]
```

A comparison like `· > 3` is not a `Bool` by itself, but Lean turns it into one for you wherever a `Bool` is needed.

## Pipelines

The results can be chained. Written inside out, you read from the middle to the outside:

```lean
def numbers : List Nat := [1, 2, 3, 4, 5, 6]

#eval List.map (· * 3) (List.filter (· % 2 == 1) numbers)
```

Output:

```text
[3, 9, 15]
```

The operator `|>` turns this around. `x |> f` means `f x`, so the data goes first and you read left to right. The variant `|>.` does the same for a dot call: `xs |>.map f` is `xs.map f`.

```lean
def numbers : List Nat := [1, 2, 3, 4, 5, 6]

#eval numbers |> List.filter (· % 2 == 1) |> List.map (· * 3)
#eval numbers |>.filter (· % 2 == 1) |>.map (· * 3)
```

Output:

```text
[3, 9, 15]
[3, 9, 15]
```

Read it as: take `numbers`, keep the odd ones, multiply each by 3. The order matters. Doing the two steps the other way round can give another result:

```lean
def numbers : List Nat := [1, 2, 3, 4, 5, 6]

#eval numbers |>.map (· * 3) |>.filter (· > 10)
#eval numbers |>.filter (· > 10) |>.map (· * 3)
```

Output:

```text
[12, 15, 18]
[]
```

In the first line the numbers are multiplied first, so `4`, `5` and `6` become big enough. In the second line nothing is bigger than `10` before multiplying, so nothing is left.

## What to take away

- When two functions differ in one piece, make the piece a parameter. That is how `map` and `filter` come about.
- `map f` changes every element and keeps the length. `filter p` keeps the elements for which `p` is `true` and keeps their order.
- `List.map` and `List.filter` are the library versions, and `xs.map f` is the same as `List.map f xs`.
- `xs |>.filter p |>.map f` reads in the order the work is done.
