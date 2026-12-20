-- One random state is passed on from sample to sample, so the samples differ from each other.
-- (A fresh state for every sample would give the same first random number every time.)
def sampleRun {α : Type} (g : Gen α) (size : Nat -> Nat) : Nat -> Nat -> StdGen -> List (Option α)
  | 0, _, _ => []
  | n + 1, i, s =>
    match ReaderT.run (StateT.run g (ULift.up s)) (ULift.up (size i)) with
    | .ok (a, s') => some a :: sampleRun g size n (i + 1) s'.down
    | .error _ => none :: sampleRun g size n (i + 1) (stdNext s).2

def sampleSeed : Nat := 20240

def refList : Tree -> List Nat
  | .leaf => []
  | .node l v r => refList l ++ [v] ++ refList r

def refOrdered (t : Tree) : Bool :=
  let xs := refList t
  (xs.zip (xs.drop 1)).all (fun p => p.1 < p.2) && (match t with
    | .leaf => true
    | .node l v r => refOrdered l && refOrdered r && (refList l).all (fun y => y < v) && (refList r).all (fun y => v < y))

def refInsert (x : Nat) : Tree -> Tree
  | .leaf => .node .leaf x .leaf
  | .node l v r => if x < v then .node (refInsert x l) v r else if x > v then .node l v (refInsert x r) else .node l v r

def insertEqualRight (x : Nat) : Tree -> Tree
  | .leaf => .node .leaf x .leaf
  | .node l v r => if x < v then .node (insertEqualRight x l) v r else .node l v (insertEqualRight x r)

def insertAtRoot (x : Nat) (t : Tree) : Tree := .node t x .leaf

def insertAlwaysLeft (x : Nat) : Tree -> Tree
  | .leaf => .node .leaf x .leaf
  | .node l v r => .node (insertAlwaysLeft x l) v r

def insertLosesRight (x : Nat) : Tree -> Tree
  | .leaf => .node .leaf x .leaf
  | .node l v r => if x < v then .node (insertLosesRight x l) v r else if x > v then .node l v (.node .leaf x .leaf) else .node l v r

def samples : List (Option Tree) := sampleRun genTree (fun i => i % 15) 80 0 (mkStdGen sampleSeed)

#eval Studylus.check "Tree.toList .leaf" (Tree.toList .leaf) ([] : List Nat)
#eval Studylus.check "Tree.toList smallTree" (Tree.toList smallTree) [1, 3, 5]
#eval Studylus.check "Tree.toList crookedTree" (Tree.toList crookedTree) [3, 7, 5, 8]
#eval Studylus.check "Tree.ordered .leaf" (Tree.ordered .leaf) true
#eval Studylus.check "Tree.ordered smallTree" (Tree.ordered smallTree) true
#eval Studylus.check "Tree.ordered crookedTree" (Tree.ordered crookedTree) false
#eval Studylus.check "Tree.ordered (.node .leaf 4 (.node (.node .leaf 2 .leaf) 6 .leaf))" (Tree.ordered (.node .leaf 4 (.node (.node .leaf 2 .leaf) 6 .leaf))) false
#eval Studylus.check "Tree.ordered (.node (.node .leaf 3 .leaf) 3 .leaf)" (Tree.ordered (.node (.node .leaf 3 .leaf) 3 .leaf)) false
#eval Studylus.check "Tree.insert 4 .leaf" (Tree.insert 4 .leaf) (.node .leaf 4 .leaf)
#eval Studylus.check "Tree.insert 4 smallTree" (Tree.insert 4 smallTree) (.node (.node .leaf 1 .leaf) 3 (.node (.node .leaf 4 .leaf) 5 .leaf))
#eval Studylus.check "Tree.insert 9 smallTree" (Tree.insert 9 smallTree) (.node (.node .leaf 1 .leaf) 3 (.node .leaf 5 (.node .leaf 9 .leaf)))
#eval Studylus.check "Tree.insert 3 smallTree" (Tree.insert 3 smallTree) (smallTree)
#eval Studylus.check "insertOk Tree.insert 4 smallTree" (insertOk Tree.insert 4 smallTree) true
#eval Studylus.check "insertOk refInsert 3 smallTree" (insertOk refInsert 3 smallTree) true
#eval Studylus.check "insertOk refInsert 9 .leaf" (insertOk refInsert 9 .leaf) true
#eval Studylus.check "insertOk refInsert 4 crookedTree" (insertOk refInsert 4 crookedTree) true
#eval Studylus.check "insertOk insertEqualRight 3 smallTree" (insertOk insertEqualRight 3 smallTree) false
#eval Studylus.check "insertOk insertAtRoot 3 smallTree" (insertOk insertAtRoot 3 smallTree) false
#eval Studylus.check "insertOk insertAtRoot 9 smallTree" (insertOk insertAtRoot 9 smallTree) true
#eval Studylus.check "insertOk insertAlwaysLeft 9 smallTree" (insertOk insertAlwaysLeft 9 smallTree) false
#eval Studylus.check "insertOk insertLosesRight 9 smallTree" (insertOk insertLosesRight 9 smallTree) false
#eval Studylus.check "insertOk (fun _ t => t) 4 smallTree" (insertOk (fun _ t => t) 4 smallTree) false
#eval Studylus.check "insertOk (fun x t => refInsert (x + 1) t) 4 smallTree" (insertOk (fun x t => refInsert (x + 1) t) 4 smallTree) false
#eval Studylus.check "samples that failed or are not search trees" (samples.filter (fun s => match s with | some t => !refOrdered t | none => true) |>.length) 0
#eval Studylus.check "80 samples contain at least 15 different trees" (decide ((samples.filterMap id).eraseDups.length >= 15)) true
#eval Studylus.check "some sample is the empty tree" (samples.any (fun s => match s with | some t => t == Tree.leaf | none => false)) true
#eval Studylus.check "some sample has 4 or more values" (samples.any (fun s => match s with | some t => (refList t).length >= 4 | none => false)) true
