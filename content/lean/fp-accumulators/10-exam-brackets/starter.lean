inductive Result where
  | ok (deepest : Nat)
  | wrongCloser (pos : Nat)
  | unclosed (pos : Nat)
  deriving Repr, BEq

-- Step 1
def closerOf (c : Char) : Option Char :=
  sorry

def isCloser (c : Char) : Bool :=
  sorry

-- Step 2
def balanced (cs : List Char) : Bool :=
  sorry

-- Step 3
def deepest (cs : List Char) : Option Nat :=
  sorry

-- Step 4
def scan (cs : List Char) : Result :=
  sorry
