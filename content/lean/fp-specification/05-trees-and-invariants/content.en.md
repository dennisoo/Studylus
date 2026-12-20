## A rule that is not about one place

A **search tree** keeps numbers in order so that you can find a number fast. In each node, **all** values in the left subtree are smaller than the value of the node, and **all** values in the right subtree are bigger. A rule that holds for every value of a type is an **invariant**. Every function that builds a tree has to keep it, and a good test checks this for every tree the function makes.

Here is the type, and a function that lists the values from left to right (the **in-order list**). A `Tree` is either a `leaf` (nothing) or a `node` with a left subtree, a value and a right subtree. `Tree.toList` puts the list of the left subtree first, then the value, then the list of the right subtree. The `++` sign joins two lists.

A search tree gives a strictly increasing in-order list. This is a good way to state the invariant: `ordered t` is true if `t.toList` goes up every time.

There is a tempting shortcut: compare each node only with its two children. It looks right, but it is not enough:

```figure
{"type":"tree","alt":"A binary tree with root 5. Its left child is 3, and 3 has a right child 7. The root also has a right child 8. The value 7 is marked: it sits in the left subtree of 5, but it is bigger than 5.","caption":"Every node is fine next to its children: 3 < 5, 7 > 3, 8 > 5. But 7 is in the left subtree of 5 and is bigger than 5. The tree is not a search tree.","trees":[{"root":[5,[3,null,7],8],"on":[7]}]}
```

```lean
inductive Tree where
  | leaf
  | node (left : Tree) (value : Nat) (right : Tree)
  deriving Repr

def Tree.toList : Tree -> List Nat
  | .leaf => []
  | .node l x r => l.toList ++ [x] ++ r.toList

def strictlyIncreasing : List Nat -> Bool
  | x :: y :: rest => x < y && strictlyIncreasing (y :: rest)
  | _ => true

def Tree.ordered (t : Tree) : Bool :=
  strictlyIncreasing t.toList

def Tree.localOk : Tree -> Bool
  | .leaf => true
  | .node l x r =>
    (match l with | .leaf => true | .node _ y _ => y < x) &&
    (match r with | .leaf => true | .node _ y _ => y > x) &&
    l.localOk && r.localOk

def crooked : Tree :=
  .node (.node .leaf 3 (.node .leaf 7 .leaf)) 5 (.node .leaf 8 .leaf)

#eval crooked.toList
#eval crooked.localOk
#eval crooked.ordered
```

Output:

```text
[3, 7, 5, 8]
true
false
```

The check against the children (`localOk`) accepts the crooked tree. The in-order list `[3, 7, 5, 8]` is not increasing, so `ordered` rejects it. The in-order list is the better definition, because it looks at all values at once. (`match l with | .leaf => true | ...` looks at the shape of `l`: it is a leaf, or it is a node whose value is called `y`. The underscore `_` means "I do not need this part".)

## Testing `insert`

`Tree.insert x t` puts `x` into a search tree. It goes left if `x` is smaller than the node, right if bigger, and does nothing if `x` is already there. The wrong version `insertDup` forgets the "already there" case: it sends an equal value to the right. The result is then a tree with the same value twice, and the specification below says that an existing value changes nothing.

What does a good specification say (lesson 3)? It fixes the values and their order. It leaves open which shape the new tree has, because many shapes are correct. For a search tree `t` and a number `x`:

1. If `t` is ordered, then `insert x t` is ordered (the invariant).
2. Its in-order list is the one of `t` with `x` at the right place, or the unchanged list if `x` is in it already (the model: lists are simple).

The property `insertOk` states both. Its first part `!t.ordered ||` is the precondition: if the input is not a search tree, the answer is `true`. This only works if the generator makes search trees, so we build the generator from `insert` itself: take random numbers and insert them one after the other into `leaf`. `xs.foldl f start` goes through `xs` and uses `f` on the result so far and the next element. The result always satisfies the invariant. The **shrinker** returns the two subtrees `[l, r]` of a node, and both are search trees again, because a part of a search tree keeps the rule. They are also smaller. Shrinking works as in lesson 2; for a `leaf` there is nothing smaller.

```lean
import Plausible
open Plausible

inductive Tree where
  | leaf
  | node (left : Tree) (value : Nat) (right : Tree)
  deriving Repr

def Tree.toList : Tree -> List Nat
  | .leaf => []
  | .node l x r => l.toList ++ [x] ++ r.toList

def strictlyIncreasing : List Nat -> Bool
  | x :: y :: rest => x < y && strictlyIncreasing (y :: rest)
  | _ => true

def Tree.ordered (t : Tree) : Bool :=
  strictlyIncreasing t.toList

def Tree.insert (x : Nat) : Tree -> Tree
  | .leaf => .node .leaf x .leaf
  | .node l v r =>
    if x < v then .node (l.insert x) v r
    else if x > v then .node l v (r.insert x)
    else .node l v r

def insertDup (x : Nat) : Tree -> Tree
  | .leaf => .node .leaf x .leaf
  | .node l v r =>
    if x < v then .node (insertDup x l) v r
    else .node l v (insertDup x r)

def treeOf (xs : List Nat) : Tree :=
  xs.foldl (fun t x => t.insert x) Tree.leaf

instance : Arbitrary Tree where
  arbitrary := do
    let xs <- Gen.listOf (Arbitrary.arbitrary : Gen Nat)
    return treeOf xs

instance : Shrinkable Tree where
  shrink
    | .leaf => []
    | .node l _ r => [l, r]

def insertOk (ins : Nat -> Tree -> Tree) (x : Nat) (t : Tree) : Bool :=
  let before := t.toList
  let expected :=
    if before.contains x then before
    else before.filter (fun y => y < x) ++ [x] ++ before.filter (fun y => y > x)
  !t.ordered || ((ins x t).ordered && (ins x t).toList == expected)

#eval Testable.check (forall t : Tree, t.ordered = true)
#eval Testable.check (forall x : Nat, forall t : Tree, insertOk Tree.insert x t = true)
#eval Testable.check (forall x : Nat, forall t : Tree, insertOk insertDup x t = true) { randomSeed := some 1 }
```

Output:

```text
Unable to find a counter-example
Unable to find a counter-example
===================
Found a counter-example!
x := 0
t := Tree.node (Tree.leaf) 0 (Tree.leaf)
issue: false does not hold
(1 shrinks)
-------------------
```

The first check tests the generator: every tree it makes is a search tree. The second tests the real `insert`. The third finds the bug in `insertDup`: inserting `0` into a tree that has `0` already gives a tree with two zeros. The counterexample is a single node, found after one shrink step.

A note on `deriving Arbitrary` for `Tree`: Lean could build a generator for you, but for a tree type like this one the trees become huge (thousands of nodes already at size `14`), and it does not know the invariant. Building the tree with `insert` is better here.

The generator makes trees of many shapes but of limited size, since `Gen.listOf` is limited by the size from lesson 2. Larger or special shapes (always growing values, so that the tree is a long chain) are rare. If you need them, write a second generator for them.

## Where tests end and proofs begin

A passed check is no proof, since only about 100 inputs were tried. Lean can also **prove** a statement for every input. The statement is a `theorem`, and the proof comes after `:= by`. A short example:

```lean
theorem rev_rev (xs : List Nat) : xs.reverse.reverse = xs := by simp
#check rev_rev
```

Output:

```text
rev_rev (xs : List Nat) : xs.reverse.reverse = xs
```

`simp` is a tool that tries to prove the goal by rewriting with known facts, and for this statement it succeeds. When Lean accepts a theorem, it is true for **all** lists. Proofs for the properties in this topic (such as `insertOk`) are possible but longer, and are not part of this topic. A good way to work: first write the property and test it with random inputs, find the wrong ideas cheaply, and only then decide whether a proof is worth it.

## Common misconceptions

- **"If every node fits its children, the tree is ordered."** A deeper value can still be on the wrong side. Use the in-order list.
- **"A tree generator can take any tree."** A search tree is a tree with an invariant. Build it with `insert`, then test the generator.
- **"A shrinker may cut a tree any way."** Only valid, smaller trees: the subtrees of a search tree are such trees.
- **"100 passed tests mean `insert` is right."** They mean that none of 100 random inputs was a counterexample. Think about special cases (a value that is already there, the empty tree) and see whether the generator makes them.

## When to use it

For every type with an invariant: state the invariant as a function, write a generator that keeps it, test the generator, and then test every function that builds or changes the type with the pair "result keeps the invariant" and "result agrees with a simple model".

## What to take away

- An invariant belongs to the whole value. Test it with a function that looks at all of it, such as the in-order list.
- Build valid trees by construction (`insert` of random values). Shrink to valid subtrees.
- A good specification for `insert`: the invariant holds and the in-order list is the model's result.
- Random tests find bugs fast, but only a proof says "for every input".
