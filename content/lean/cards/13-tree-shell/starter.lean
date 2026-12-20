inductive ShellTree where
  | leaf (mark : Nat)
  | join (left right : ShellTree)
  deriving Repr, BEq

def treeShell (tree : ShellTree) : ShellTree :=
  sorry
