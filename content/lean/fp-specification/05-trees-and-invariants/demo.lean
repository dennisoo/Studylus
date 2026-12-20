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

instance : Arbitrary Tree where
  arbitrary := do
    let xs <- Gen.listOf (Arbitrary.arbitrary : Gen Nat)
    return xs.foldl (fun t x => t.insert x) Tree.leaf

instance : Shrinkable Tree where
  shrink
    | .leaf => []
    | .node l _ r => [l, r]

-- The generator keeps the invariant.
#eval Testable.check (forall t : Tree, t.ordered = true)
