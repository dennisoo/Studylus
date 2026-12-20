structure Piece where
  name : String
  colour : String
  deriving Repr, BEq

structure Top where
  name : String
  jackets : List String
  deriving Repr, BEq

instance : Monad List where
  pure x := [x]
  bind xs f := xs.flatMap f

def pairs (tops bottoms : List Piece) : List (String × String) :=
  sorry

def withJacket (tops : List Top) (bottoms : List String) : List (String × String × String) :=
  sorry

def packings (limit : Nat) (items : List (String × Nat)) : List (List String) :=
  sorry
