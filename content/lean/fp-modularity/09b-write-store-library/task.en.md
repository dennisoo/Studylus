You build a small **library of stores**: places where items are put in and can be listed again. A stack, a line (queue) and an array are all stores, and the code that works with stores should not care which one it is. The interface is a class over **type constructors**:

```text
class Store (f : Type -> Type) where
  empty {α : Type} : f α                      -- a store without items
  put {α : Type} : α -> f α -> f α             -- put an item into a store
  items {α : Type} : f α -> List α             -- all items, in the order in which they leave
```

The word `items` means: the order in which the items would **leave** the store. Each kind of store has its own order. The starter has the class and the first instance, `Stack`: `put` puts the new item on top, and `items` lists the top first. So after the puts `1`, `2`, `3` (in this order), the items of a stack are `[3, 2, 1]`.

**Step 1.** Write `instance : Store Line`. A `Line` keeps its items in `entries`, the oldest first. `put` puts the new item at the **end** of `entries`, and `items` is `entries`. After the puts `1`, `2`, `3` the items are `[1, 2, 3]`.

**Step 2.** Write `instance : Store Array`. `put` puts the new item at the end of the array (`Array.push`), and `items` is the list of the array (`Array.toList`). After the puts `1`, `2`, `3` the items are `[1, 2, 3]`.

**Step 3.** Write the instance for the wrapper `Flip f`. A `Flip f α` holds a store `inner : f α` and **turns its order around**: `empty` is the empty inner store, `put` puts into the inner store, and `items` is the items of the inner store **in reverse order**. The instance needs `[Store f]`, so it works for every kind of store: for a `Flip Stack` the items leave bottom first.

**Step 4.** Write these functions. They may use only `Store.empty`, `Store.put` and `Store.items`, and no function of a special store.

- `fromList xs` puts the items of `xs` into an empty store, the first item of the list first.
- `size s` is the number of items in `s`.
- `moveAll s` takes the items of `s`, in the order of `Store.items s`, and puts them into an empty store of another kind, the first item first. The kind of the result is chosen by the caller.
- `firstTwo? s` is `some (a, b)` if the store has at least two items, where `a` and `b` are the first two items in the order of `Store.items s`. Otherwise it is `none`.
- `merge a b` puts the items of `b`, in the order of `Store.items b`, one after another into `a`, and gives the store.

For example `Store.items (fromList [1, 2, 3] : Line Nat)` is `[1, 2, 3]`, and `Store.items (moveAll (fromList [1, 2, 3] : Stack Nat) : Line Nat)` is `[3, 2, 1]`, because the stack lists `3` first and the line takes the items in that order. The type after a colon tells Lean which store you want; without it the call is "stuck".
