inductive Op where
  | read
  | write (k : Nat)
  | lock (name : String)
  | unlock (name : String)
  deriving Repr, BEq

structure World where
  shared : Nat
  taken : List String
  deriving Repr, BEq

structure Thread where
  own : Nat
  todo : List Op
  deriving Repr, BEq

inductive Ending where
  | value (n : Nat)
  | deadlock
  deriving Repr, BEq

def stepThread (world : World) (thread : Thread) : Option (World × Thread) :=
  sorry

def moves (world : World) (threads : List Thread) : List (World × List Thread) :=
  sorry

def endings (fuel : Nat) (world : World) (threads : List Thread) : List Ending :=
  sorry

def explore (start : Nat) (programs : List (List Op)) : List Ending :=
  sorry
