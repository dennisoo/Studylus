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

def full : Nat -> Tree
  | 0 => .leaf
  | n + 1 => .node (full n) 1 (full n)

#eval treeSum 2 (full 10)
