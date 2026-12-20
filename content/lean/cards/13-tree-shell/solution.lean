inductive ShellTree where
  | leaf (mark : Nat)
  | join (left right : ShellTree)
  deriving Repr, BEq

def treeShell : ShellTree -> ShellTree
  | .leaf _ => .leaf 0
  | .join left right => .join (treeShell left) (treeShell right)
