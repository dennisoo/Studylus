import Plausible
open Plausible

-- A search tree of numbers. In every node, all values of the left subtree are
-- smaller, and all values of the right subtree are bigger than the value of the node.
inductive Tree where
  | leaf
  | node (left : Tree) (value : Nat) (right : Tree)
  deriving Repr, BEq

-- Two trees to try your functions on.
def smallTree : Tree := .node (.node .leaf 1 .leaf) 3 (.node .leaf 5 .leaf)
-- Not a search tree: 7 is in the left subtree of 5.
def crookedTree : Tree := .node (.node .leaf 3 (.node .leaf 7 .leaf)) 5 (.node .leaf 8 .leaf)

-- Given: are the numbers strictly ascending (each one bigger than the one before)?
def strictlyAscending : List Nat -> Bool
  | x :: y :: rest => x < y && strictlyAscending (y :: rest)
  | _ => true

-- Step 1
def Tree.toList (t : Tree) : List Nat :=
  match t with
  | .leaf => []
  | .node l v r => l.toList ++ [v] ++ r.toList

-- Step 2
def Tree.ordered (t : Tree) : Bool :=
  strictlyAscending t.toList

-- Step 3
def Tree.insert (x : Nat) (t : Tree) : Tree :=
  match t with
  | .leaf => .node .leaf x .leaf
  | .node l v r =>
    if x < v then .node (l.insert x) v r
    else if x > v then .node l v (r.insert x)
    else t

-- Step 4
def insertOk (ins : Nat -> Tree -> Tree) (x : Nat) (t : Tree) : Bool :=
  let before := t.toList
  let result := ins x t
  let expected :=
    if before.contains x then before
    else before.filter (fun y => y < x) ++ [x] ++ before.filter (fun y => y > x)
  !t.ordered || (result.ordered && result.toList == expected)

-- Step 5
def genTree : Gen Tree :=
  do
    let xs <- Gen.listOf (Arbitrary.arbitrary : Gen Nat)
    return xs.foldl (fun tree x => tree.insert x) Tree.leaf
